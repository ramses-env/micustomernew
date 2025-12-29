<?php
namespace App\Http\Controllers\Api\Glitch;
use App\Helpers\TicketFilter;
use App\Http\Controllers\Api\BaseController;
use App\Http\Controllers\GlitchController;
use App\Http\Controllers\LostAndFoundController;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
class GlitchApiController extends BaseController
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
    $statesString = $request->query('states', 'Pendiente,Completado');
    // Convertir la cadena en un arreglo
    $states = explode(',', $statesString);
    // Validar cada estado individualmente
    $validStates = ['Pendiente', 'Completado']; // Estados válidos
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
    $glitchController = new GlitchController();
    $tickets = $glitchController->obtenerGlitches($fechaInicioParseada,$fechaFinParseada,$unidadId,$searchTerm);
    $quantityTickets = TicketFilter::counterStates($tickets, 'estatusGlitch');
    // Filtrar los tickets por estado
    $tickets = TicketFilter::byStatus($tickets, $states, 'estatusGlitch');    
    return $this->sendResponse(
      [
        'tickets' => $tickets,
        'quantityTickets' => $quantityTickets,
      ],
      'Tickets filtrados correctamente.'
    );
  }

}