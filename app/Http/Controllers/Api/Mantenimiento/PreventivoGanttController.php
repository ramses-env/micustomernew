<?php

namespace App\Http\Controllers\Api\Mantenimiento;

use App\Http\Controllers\Controller;
use App\Helpers\TicketFilter;
use App\Models\ModuloTicket;
use App\Models\ModuloMantenimiento;
use Carbon\Carbon;
use Illuminate\Http\Request;

class PreventivoGanttController extends Controller
{
    public function index(Request $request)
    {
        $unidadId = session('unidad_id');
        $mes = $request->query('mes'); // formato esperado: YYYY-MM
        $filtrarPorMes = false;
        $inicioMes = null;
        $finMes = null;
        if (is_string($mes)) {
            try {
                // Validar formato exacto YYYY-MM
                $dt = Carbon::createFromFormat('Y-m', $mes);
                if ($dt && $dt->format('Y-m') === $mes) {
                    $inicioMes = $dt->copy()->startOfMonth();
                    $finMes = $dt->copy()->endOfMonth();
                    $filtrarPorMes = true;
                }
            } catch (\Throwable $e) {
                // Ignorar filtro si formato inválido
            }
        }
        // Sin filtro por mes: traer todos los preventivos de la unidad
        $tickets = ModuloTicket::getTickets(['unidadId' => $unidadId]);

        // Incluir únicamente tickets Preventivos:
        // Criterio base: tener fecha_programada (típico de preventivos).
        // Criterio adicional (si existe columna): tipoTicket === 'Preventivo'.
        $ticketsPreventivos = collect($tickets)->filter(function ($t) {
            $esProgramado = !empty($t->fecha_programada);
            $esTipoPreventivo = property_exists($t, 'tipoTicket')
                ? (strcasecmp((string) $t->tipoTicket, 'Preventivo') === 0)
                : false;
            return $esProgramado || $esTipoPreventivo;
        });

        $itemsTickets = $ticketsPreventivos->map(function ($t) {
            $inicio = !empty($t->fecha_programada)
                ? Carbon::parse($t->fecha_programada)->copy()->startOfDay()
                : Carbon::parse($t->fCreacionTicket)->copy()->startOfDay();
            $fin = $inicio->copy()->endOfDay();

            return [
                'id' => $t->idModuloTicket,
                'folio' => $t->folioTicket,
                'titulo' => $t->nombreEtiqueta ?? $t->descripcionTicket ?? 'Tarea',
                'categoria' => $t->nombreArea ?? 'General',
                'estado' => $t->estatusTicket ?? 'Pendiente',
                'responsable' => $t->nombreAnfitrion ?? 'Sin asignar',
                'inicio' => $inicio->toDateTimeString(),
                'fin' => $fin->toDateTimeString(),
                'prioridad' => $t->prioridadTicket ?? '',
                'tipo' => 'range',
                'lugar' => $t->nombreHL ?? '',
                'clasificacion' => 'Externo',
                'tipoActividad' => null,
                'costo' => $t->costo ?? null,
            ];
        })->values();

        $mantto = ModuloMantenimiento::getTickets(['unidadId' => $unidadId]);
        $manttoPreventivos = collect($mantto)->filter(function ($m) {
            $esTipo = isset($m->tipo) && strcasecmp((string) $m->tipo, 'Preventivo') === 0;
            $tieneCompromiso = !empty($m->fCompromisoMantenimiento);
            return $esTipo || $tieneCompromiso;
        });

        $itemsMantto = $manttoPreventivos->map(function ($m) {
            $base = !empty($m->fCompromisoMantenimiento)
                ? Carbon::parse($m->fCompromisoMantenimiento)
                : Carbon::parse($m->fCreacionMantenimiento);
            $inicio = $base->copy()->startOfDay();
            $fin = $base->copy()->endOfDay();
            $tipoActividad = $m->tipoActividad ?? null;
            $tipoActividadNorm = $tipoActividad ? strtoupper(trim($tipoActividad)) : null;
            if ($tipoActividadNorm === 'MANTENIEMINTO') {
                $tipoActividadNorm = 'MANTENIMIENTO';
            }
            return [
                'id' => 'M-' . $m->idModuloMantenimiento,
                'folio' => $m->folioMantenimiento,
                'titulo' => $m->etiquetaNombre ?? $m->comentarioMantenimiento ?? 'Tarea',
                'categoria' => $m->areaNombre ?? 'General',
                'estado' => $m->estatusMantenimiento ?? 'Pendiente',
                'responsable' => $m->nombreAnfitrion ?? 'Sin asignar',
                'inicio' => $inicio->toDateTimeString(),
                'fin' => $fin->toDateTimeString(),
                'prioridad' => $m->prioridadMantenimiento ?? '',
                'tipo' => 'range',
                'lugar' => $m->habitacionLugarNombre ?? '',
                'clasificacion' => $m->clasificacion ?? 'Interno',
                'tipoActividad' => $tipoActividadNorm,
                'costo' => $m->costoMXN ?? null,
            ];
        })->values();

        // Unificar ambas fuentes
        $items = $itemsTickets->merge($itemsMantto)->values();

        // Filtrar por mes si se solicitó
        if ($filtrarPorMes && $inicioMes && $finMes) {
            $items = $items->filter(function ($it) use ($inicioMes, $finMes) {
                try {
                    $ini = Carbon::parse($it['inicio']);
                    $fin = Carbon::parse($it['fin']);
                } catch (\Throwable $e) {
                    return false;
                }
                // Intersección con el rango del mes
                return $ini->lte($finMes) && $fin->gte($inicioMes);
            })->values();
        }

        return response()->json($items);
    }
}
