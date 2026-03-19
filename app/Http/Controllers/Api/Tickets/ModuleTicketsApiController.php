<?php

namespace App\Http\Controllers\Api\Tickets;

use App\Helpers\TicketFilter;
use App\Http\Controllers\Api\BaseController;
use App\Http\Controllers\TicketController;
use App\Models\ModuloTicket;
use Illuminate\Http\Request;
use App\Traits\ValidatesStates;
use Carbon\Carbon;

class ModuleTicketsApiController extends BaseController
{
    use ValidatesStates;
    public function index(Request $request)
    {
        $unityId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        if (!$unityId) {
            return $this->sendError('Unidad no válida.');
        }
        $states = $this->validateStates($request);
        if (is_a($states, 'Illuminate\Http\JsonResponse')) {
            return $states;
        }   
        $fechaInicio = $request->input('fechaInicio',  date('Y-m-d'));
        $fechaFin = $request->input('fechaFin', date('Y-m-d'));
        $searchTerm = $request->input('searchTerm');
        $isRangeActive = $request->input('fechaInicio') !== null && $request->input('fechaFin') !== null;
        $filters = [
            'unidadId' => $unityId,
            'fechaInicio' => $fechaInicio,
            'fechaFin' => $fechaFin,
            'isRangeActive' => $isRangeActive,
            'searchTerm' => $searchTerm,
        ];
        $tickets = ModuloTicket::getTickets($filters);
        $tickets = TicketFilter::filterByProgrammedWindow($tickets);
        $tickets = TicketFilter::filterTickets($tickets, $isRangeActive, $fechaInicio, $fechaFin);
        $collection = collect($tickets);
        $ticketController = new TicketController();
        $ticketController->actualizarEstatus(); // Actualizar estatus de los tickets
        $tickets = $collection->map(function ($ticket) use ($ticketController) {
            $ticket->clasePrioridad = $ticketController->getClasePrioridad($ticket->prioridadTicket);
            return $ticket;
        });
        $filteredTickets = TicketFilter::excludeDepartments($tickets);
        $quantityTickets = TicketFilter::statesCounter($filteredTickets);
        $filteredTickets = TicketFilter::byStatus($filteredTickets, $states, 'estatusTicket');

        return $this->sendResponse(['tickets' => $filteredTickets, 'quantityTickets' => $quantityTickets], 'Tickets filtrados correctamente.');
    }

    public function manttoTickets(Request $request)
    {
        $unityId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        if (!$unityId) {
            return $this->sendError('Unidad no válida.');
        }
        $states = $this->validateStates($request);
        if (is_a($states, 'Illuminate\Http\JsonResponse')) {
            return $states;
        }   
        $fechaInicio = $request->input('fechaInicio',  date('Y-m-d'));
        $fechaFin = $request->input('fechaFin', date('Y-m-d'));
        $searchTerm = $request->input('searchTerm');
        $isRangeActive = $request->input('fechaInicio') !== null && $request->input('fechaFin') !== null;
        $filters = [
            'unidadId' => $unityId,
            'fechaInicio' => $fechaInicio,
            'fechaFin' => $fechaFin,
            'isRangeActive' => $isRangeActive,
            'searchTerm' => $searchTerm,
            'departamento' => 'mantenimiento'
        ];
        $tickets = ModuloTicket::getTickets($filters);
        $tickets = TicketFilter::filterByProgrammedWindow($tickets);
        $tickets = TicketFilter::filterTickets($tickets, $isRangeActive, $fechaInicio, $fechaFin);
        $collection = collect($tickets);
        $ticketController = new TicketController();
        $ticketController->actualizarEstatus(); // Actualizar estatus de los tickets
        $tickets = $collection->map(function ($ticket) use ($ticketController) {
            $ticket->clasePrioridad = $ticketController->getClasePrioridad($ticket->prioridadTicket);
            return $ticket;
        });
        $quantityTickets = TicketFilter::statesCounter($tickets);
        $tickets = TicketFilter::byStatus($tickets, $states, 'estatusTicket');

        return $this->sendResponse(['tickets' => $tickets, 'quantityTickets' => $quantityTickets], 'Tickets filtrados correctamente.');
    }

    public function tecnologiaTickets(Request $request)
    {
        $unityId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        if (!$unityId) {
            return $this->sendError('Unidad no válida.');
        }
        $states = $this->validateStates($request);
        if (is_a($states, 'Illuminate\Http\JsonResponse')) {
            return $states;
        }   
        $fechaInicio = $request->input('fechaInicio',  date('Y-m-d'));
        $fechaFin = $request->input('fechaFin', date('Y-m-d'));
        $searchTerm = $request->input('searchTerm');
        $isRangeActive = $request->input('fechaInicio') !== null && $request->input('fechaFin') !== null;
        $filters = [
            'unidadId' => $unityId,
            'fechaInicio' => $fechaInicio,
            'fechaFin' => $fechaFin,
            'isRangeActive' => $isRangeActive,
            'searchTerm' => $searchTerm,
            'departamento' => 'tecnología'
        ];
        $tickets = ModuloTicket::getTickets($filters);
        $tickets = TicketFilter::filterTickets($tickets, $isRangeActive, $fechaInicio, $fechaFin);
        $collection = collect($tickets);
        $ticketController = new TicketController();
        $ticketController->actualizarEstatus(); // Actualizar estatus de los tickets
        $tickets = $collection->map(function ($ticket) use ($ticketController) {
            $ticket->clasePrioridad = $ticketController->getClasePrioridad($ticket->prioridadTicket);
            return $ticket;
        });
        $quantityTickets = TicketFilter::statesCounter($tickets);
        $tickets = TicketFilter::byStatus($tickets, $states, 'estatusTicket');

        return $this->sendResponse(['tickets' => $tickets, 'quantityTickets' => $quantityTickets], 'Tickets filtrados correctamente.');
    }

    public function statistics(Request $request)
    {
        $nombreUnidad = session('nombreUnidad', ''); // La unidad seleccionada
        $fechaInicio = $request->input('fechaInicio', date('Y-m-01')) ?? date('Y-m-01'); // Inicio del mes en curso
        $fechaFin = $request->input('fechaFin', date('Y-m-t')) ??date('Y-m-t') ; // Fin del mes en curso
        $lugarID = $request->input('habitacionHuesped', 0);
        $etiquetaID = $request->input('etiqueta', 0);
        
        $nombreDepartamento = $request->input('departamentoTicket');
        $fechaInicioParseada = Carbon::parse($fechaInicio)->startOfDay();
        $fechaFinParseada = Carbon::parse($fechaFin)->endOfDay();
        // Validar que la unidad esté en la sesión
        if (empty($nombreUnidad)) {
            return redirect()->route('login')->withErrors('No se ha encontrado una unidad válida en la sesión.');
        }

        $tickets = ModuloTicket::with(['habitacionlugar', 'etiqueta.departamentoTicket.departamento'])
            ->where(function ($query) use ($fechaInicioParseada, $fechaFinParseada) {
                // Rango de fechas para fecha_programada o fCreacionTicket
                $query->whereBetween('fecha_programada', [$fechaInicioParseada, $fechaFinParseada])
                    ->orWhereBetween('fCreacionTicket', [$fechaInicioParseada, $fechaFinParseada]);
            })
            ->where('estatusTicket', 'Cerrado')
            ->whereHas('habitacionlugar.area.unidad', function ($query) use ($nombreUnidad) {
                $query->where('nombreUnidad', $nombreUnidad);
            })
            ->when($lugarID, fn($query) => $query->where('habitacionLugar_idHL', $lugarID))
            ->when($etiquetaID, fn($query) => $query->where('etiqueta_idEtiqueta', $etiquetaID))
            ->when(!empty($nombreDepartamento), function ($query) use ($nombreDepartamento) {
                $query->whereHas('etiqueta.departamentoTicket.departamento', fn($q) => $q->where('nombre_departamento', $nombreDepartamento)            
            );
            }, fn($query) => $query->whereHas('etiqueta.departamentoTicket.departamento', fn($q) =>$q->where('nombre_departamento', '!=', 'Mantenimiento')->where('nombre_departamento', '!=', 'Tecnología')))
            ->orderByDesc('idModuloTicket')
            ->distinct() // Distinct aplicado correctamente
            ->get();
        


        $ticketController = new TicketController();
        $informationCalculated = $ticketController->calcularEstadisticas($tickets);

        return $this->sendResponse(['information' => $informationCalculated, 'tickets' => $tickets], 'Estadísticas de tickets obtenidas correctamente.');
    }
}
