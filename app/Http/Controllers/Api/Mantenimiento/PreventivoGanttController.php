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
        // Obtener preventivos del módulo Tickets
        $tickets = ModuloTicket::getTickets();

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

        // Mapear Tickets -> items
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
                'clasificacion' => $t->nombreEtiqueta ?? null,
                'tipoActividad' => 'Preventivo',
                'costo' => $t->costo ?? null,
            ];
        })->values();

        // Obtener preventivos del módulo Mantenimiento Interno (si tipo = 'Preventivo' o con fCompromisoMantenimiento)
        $mantto = ModuloMantenimiento::getTickets();
        $manttoPreventivos = collect($mantto)->filter(function ($m) {
            $esTipo = isset($m->tipo) && strcasecmp((string) $m->tipo, 'Preventivo') === 0;
            $tieneCompromiso = !empty($m->fCompromisoMantenimiento);
            return $esTipo || $tieneCompromiso;
        });

        // Mapear Mantenimiento -> items
        $itemsMantto = $manttoPreventivos->map(function ($m) {
            $base = !empty($m->fCompromisoMantenimiento)
                ? Carbon::parse($m->fCompromisoMantenimiento)
                : Carbon::parse($m->fCreacionMantenimiento);
            $inicio = $base->copy()->startOfDay();
            $fin = $base->copy()->endOfDay();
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
                'clasificacion' => $m->etiquetaNombre ?? null,
                'tipoActividad' => 'Preventivo',
                'costo' => null,
            ];
        })->values();

        // Unificar ambas fuentes
        $items = $itemsTickets->merge($itemsMantto)->values();

        return response()->json($items);
    }
}
