<?php

namespace App\Http\Controllers\Api\Mantenimiento;

use App\Helpers\TicketFilter;
use App\Http\Controllers\Api\BaseController;
use App\Http\Controllers\MantenimientoController;
use App\Models\ModuloMantenimiento;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ManttoTicketsApiController extends BaseController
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
    $tipoWorkOrder = $request->input('tipo');
    $filters = [
      'unidadId' => $unidadId,
      'fechaInicio' => $fechaInicio,
      'fechaFin' => $fechaFin,
      'searchTerm' => $searchTerm,
      'tipoWorkOrder' => $tipoWorkOrder
    ];
    $tickets = ModuloMantenimiento::getTickets($filters);
    $mantenimientoController = new MantenimientoController();
    $mantenimientoController->actualizarEstatus();
    // Añadir la clase de prioridad a cada ticket
    $tickets = $tickets->map(function ($ticket) use ($mantenimientoController) {
      $ticket->clasePrioridad = $mantenimientoController->getClasePrioridad($ticket->prioridadMantenimiento);
      return $ticket;
    });
    $tickets = TicketFilter::filterByProgrammedWindow($tickets);
    $quantityTickets = TicketFilter::counterStates($tickets, 'estatusMantenimiento');
    // Filtrar los tickets por estado
    $tickets = TicketFilter::byStatus($tickets, $states, 'estatusMantenimiento');    

    return $this->sendResponse(
      [
        'tickets' => $tickets,
        'quantityTickets' => $quantityTickets,
      ],
      'Tickets filtrados correctamente.'
    );
  }

  public function statistics (Request $request){
    $unidadId = session('unidad_id');
    $fechaInicio = $request->input('fechaInicio', date('Y-m-01')) ?? date('Y-m-01');
    $fechaFin = $request->input('fechaFin', date('Y-m-t')) ?? date('Y-m-t');
    $fechaInicioParseada = Carbon::parse($fechaInicio)->startOfDay();
    $fechaFinParseada = Carbon::parse($fechaFin)->endOfDay();
    $habitacionHuesped = $request->input('habitacionHuesped', 0);
    $etiqueta = $request->input('etiqueta', 0);
    // nuevo atributo
    $tipoWorkOrder = $request->input('tipo');

    $query = ModuloMantenimiento::with(['habitacionLugar', 'etiqueta', 'estatusTiempo' => function ($query) {
        $query->select('idModuloMantenimiento', 'fCompletadoMantenimiento', 'fProgresoMantenimiento', 'tiempoActividad');
    }])
    ->where(function ($query) use ($fechaInicioParseada, $fechaFinParseada) {
        // Rango de fechas para fCreacionMantenimiento
        $query->WhereBetween('fCreacionMantenimiento', [$fechaInicioParseada, $fechaFinParseada]);
    })
    ->when(!empty($tipoWorkOrder), function ($query) use ($tipoWorkOrder) {
        $query->where('tipo', $tipoWorkOrder );
    })
    ->where('estatusMantenimiento', 'Cerrado')
    ->whereHas('habitacionLugar.area.unidad', function ($q) use ($unidadId) {
        $q->where('idUnidad', $unidadId);
    });

    if ($habitacionHuesped != 0) {
        $query->where('habitacionLugar_idHL', $habitacionHuesped);
    }
    if ($etiqueta != 0) {
        $query->where('etiqueta_idEtiqueta', $etiqueta);
    }

    $ticketsMantenimiento = $query->orderBy('idModuloMantenimiento', 'desc')->get();

    $controller = new MantenimientoController();

    $informationCalculated = $controller->calcularEstadisticas($ticketsMantenimiento);
   return $this->sendResponse([
        'information' => $informationCalculated,
        'tickets' => $ticketsMantenimiento
    ], 'Estadísticas de mantenimiento obtenidas correctamente.');

  }
}
