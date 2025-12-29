<?php

namespace App\Http\Controllers\Api\LostFound;

use App\Helpers\TicketFilter;
use App\Http\Controllers\Api\BaseController;
use App\Http\Controllers\LostAndFoundController;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class LostFoundApiController extends BaseController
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
    $statesString = $request->query('states', 'Pendiente,Vencido,Completado');
    // Convertir la cadena en un arreglo
    $states = explode(',', $statesString);
    // Validar cada estado individualmente
    $validStates = ['Pendiente', 'Vencido', 'Completado']; // Estados válidos
    $invalidStates = array_diff($states, $validStates);

    // Si hay estados inválidos
    if (!empty($invalidStates)) {
      return $this->sendError('Datos inválidos', 'Los siguientes estados no son válidos: ' . implode(', ', $invalidStates), 400);
    }
    // Fechas de inicio y fin (si no se proporcionan, se utiliza el día actual)
    $fechaInicio = $request->input('fechaInicio', date('Y-m-d')) ?? date('Y-m-d');
    $fechaFin = $request->input('fechaFin', date('Y-m-d')) ?? date('Y-m-d');
    $fechaInicioParseada = Carbon::parse($fechaInicio)->startOfDay();
    $fechaFinParseada = Carbon::parse($fechaFin)->endOfDay();
    // Obtener el término de búsqueda general
    $searchTerm = $request->input('searchTerm');
    $lostFoundController = new LostAndFoundController();
    $tickets = $lostFoundController->obtenerObjetos($fechaInicioParseada,$fechaFinParseada,$unidadId,$searchTerm);
    
    $lostFoundController->actualizarEstatus();

    $quantityTickets = TicketFilter::counterStates($tickets, 'estatusLyf');
    // Filtrar los tickets por estado
    $tickets = TicketFilter::byStatus($tickets, $states, 'estatusLyf');    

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
   
   return $this->sendResponse([
       'message' => 'No disponible'
    ], 'Estadísticas de mantenimiento obtenidas correctamente.');

  }
}
