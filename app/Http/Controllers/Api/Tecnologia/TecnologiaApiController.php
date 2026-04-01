<?php

namespace App\Http\Controllers\Api\Tecnologia;

use App\Helpers\TicketFilter;
use App\Http\Controllers\Api\BaseController;
use App\Http\Controllers\TecnologiaController;
use App\Models\ModuloTi;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TecnologiaApiController extends BaseController
{
  public function index(Request $request)
  {
    $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
    // Reglas de validación
    $rules = [
      'states' => 'string', // Asegurar que sea una cadena
    ];

    // Validar la solicitud
    $validator = Validator::make($request->all(), $rules);

    // Si la validación falla
    if ($validator->fails()) {
      return $this->sendError('Datos inválidos', $validator->errors(), 400);
    }
    // Obtener los estados como una cadena separada por comas
    $statesString = $request->query('states', 'Pendiente,En progreso,Completado,Cerrado,Retrasado');
    // Convertir la cadena en un arreglo
    $states = explode(',', $statesString);
    // Validar cada estado individualmente
    $validStates = ['Pendiente', 'En progreso', 'Completado', 'Cerrado', 'Retrasado']; // Estados válidos
    $invalidStates = array_diff($states, $validStates);

    // Si hay estados inválidos
    if (!empty($invalidStates)) {
      return $this->sendError('Datos inválidos', 'Los siguientes estados no son válidos: ' . implode(', ', $invalidStates), 400);
    }
    // Fechas de inicio y fin (si no se proporcionan, se utiliza el día actual)
    $fechaInicio = $request->input('fechaInicio', date('Y-m-d')) ?? date('Y-m-d');
    $fechaFin = $request->input('fechaFin', date('Y-m-d')) ?? date('Y-m-d');
    // Obtener el término de búsqueda general
    $searchTerm = $request->input('searchTerm');
    $filters = [
      'unidadId' => $unidadId,
      'fechaInicio' => $fechaInicio,
      'fechaFin' => $fechaFin,
      'isRangeActive' => true,
    ];

    $tecnologiaController = new TecnologiaController();
    $tecnologiaController->actualizarEstatus();
    $tickets = ModuloTi::getTickets($filters);
    $tickets = collect(TicketFilter::filterByProgrammedWindow($tickets));

    // Añadir la clase de prioridad a cada ticket
    $tickets = $tickets->map(function ($ticket) use ($tecnologiaController) {
      $ticket->clasePrioridad = $tecnologiaController->getClasePrioridad($ticket->prioridadTi);
      return $ticket;
    });
    $quantityTickets = TicketFilter::counterStates($tickets, 'estatusTi');
    // Filtrar los tickets por estado
    $tickets = TicketFilter::byStatus($tickets, $states, 'estatusTi');
    return $this->sendResponse(
      [
        'tickets' => $tickets,
        'quantityTickets' => $quantityTickets,
      ],
      'Tickets filtrados correctamente.'
    );
  }
  public function statistics(Request $request)
  {
    $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

    $fechaInicio = $request->input('fechaInicio', date('Y-m-01')) ?? date('Y-m-01');
    $fechaFin = $request->input('fechaFin', date('Y-m-t')) ?? date('Y-m-t');
    $fechaInicioParseada = Carbon::parse($fechaInicio)->startOfDay();
    $fechaFinParseada = Carbon::parse($fechaFin)->endOfDay();
    $habitacionHuesped = $request->input('habitacionHuesped', 0);
    $etiqueta = $request->input('etiqueta', 0);
    // nuevo atributo
    $tipoWorkOrder = $request->input('tipo');
    $query = ModuloTi::with(['habitacionlugar', 'etiqueta'])
      ->where(function ($query) use ($fechaInicioParseada, $fechaFinParseada) {
        // Rango de fechas para fCreacionMantenimiento
        $query->WhereBetween('fCreacionTi', [$fechaInicioParseada, $fechaFinParseada]);
      })
      ->when(!empty($tipoWorkOrder), function ($query) use ($tipoWorkOrder) {
        $query->where('tipo', $tipoWorkOrder );
      })
      ->where('estatusTi', 'Cerrado')
      ->whereHas('habitacionlugar.area.unidad', function ($q) use ($unidadId) {
        $q->where('idUnidad', $unidadId);
      });

    if ($habitacionHuesped != 0) {
      $query->where('habitacionLugar_idHL', $habitacionHuesped);
    }
    if ($etiqueta != 0) {
      $query->where('etiqueta_idEtiqueta', $etiqueta);
    }

    $ticketsTi = $query->get();
    
    $tecnologiaController = new TecnologiaController();
    $informationCalculated = $tecnologiaController->calcularEstadisticas($ticketsTi);

    return $this->sendResponse([
      'information' => $informationCalculated,
      'tickets' => $ticketsTi
  ], 'Estadísticas de mantenimiento obtenidas correctamente.');
  }
}
