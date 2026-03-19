<?php

namespace App\Http\Controllers\Api\Monitoring;

use App\Helpers\FilterTicket;
use App\Http\Controllers\Api\BaseController;
use App\Models\ModuloMantenimiento;
use App\Models\ModuloTi;
use App\Models\ModuloTicket;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class MonitoringController extends BaseController
{

  private function checkTicketsBase(Request $request, bool $isBanner)
  {
    $unityId = session('unidad_id');
    if (!$unityId) {
      return $this->sendError('Unidad no válida.');
    }

    $origin = $request->input('origin');
    $todayDate = now()->subDays(1)->format('Y-m-d');
    $startDate = now()->subDays(160)->format('Y-m-d');
    // Se obtiene el nombre del departamento según el origen ya que se obtienen del mismo modelo de ticket
    $nombreDepartamento = match ($origin) {
      'mantenimientoExterno' => 'Mantenimiento',
      'tecnologiaExterno' => 'Tecnología',
      'mantenimientoInterno' => 'Mantenimiento',
      'tecnologiaInterno' => 'Tecnología',
      default => null,
    };
    $filters = [
      'unidadId' => $unityId,
      'fechaInicio' => $startDate,
      'fechaFin' => $todayDate,
      'isRangeActive' => true,
      'departamento' => $nombreDepartamento ?? ''
    ];

    // Mapeo de origen a función de obtención de tickets
    $ticketSources = [
      'tickets' => fn() => ModuloTicket::getTickets($filters),
      'mantenimientoExterno' => fn() => ModuloTicket::getTickets($filters),
      'tecnologiaExterno' => fn() => ModuloTicket::getTickets($filters),
      'mantenimientoInterno' => fn() => ModuloMantenimiento::getTickets($filters),
      'tecnologiaInterno' => fn() => ModuloTi::getTickets($filters),
    ];

    $tickets = $ticketSources[$origin] ?? fn() => [];

    if (empty($tickets())) {
      return $this->sendError('No se encontraron tickets.');
    }

    $filteredByWindow = \App\Helpers\TicketFilter::filterByProgrammedWindow($tickets());

    $filter = new FilterTicket(collect($filteredByWindow), $origin);

    if ($origin === 'tickets') {
      $filter->excludeDepartments(['Mantenimiento', 'Tecnología']);
    }

    $filter->addClasePrioridad();

    $result = $this->verifyContextUser($filter, $origin, $nombreDepartamento ?? '');

    if (!$isBanner) {
      $result->orderStatus();
      $result->groupTickets();
      $result->orderByDate();
    }

    return $this->sendResponse(
      $isBanner ? $result->statesCounter() : $result->getTickets(),
      'Tickets filtrados correctamente.'
    );
  }


  public function checkTicketsBanner(Request $request)
  {
    return $this->checkTicketsBase($request, true);
  }

  public function checkTickets(Request $request)
  {
    return $this->checkTicketsBase($request, false);
  }
  /**
   * 1. Si el rol es master o admin, no se realizan filtros
   * 2. Si el origen es mantenimientoExterno, tecnologiaExterno o Tickets no se realizan filtros
   * 3. Si el departamento del usuario logueado es diferente al departamento del ticket, se filtran los tickets por el usuario logueado
   * 4. Si el rol es departamental, se filtran los tickets por los estados Pendiente y Retrasado
   * 5. Si el rol es anfitrion, se filtran los tickets por el responsable del ticket y por el estado Retrasado
   * 6. En cualquier otro caso, no se realizan filtros
   */
  public function verifyContextUser(FilterTicket $filter, string $origin, string $nombreDepartamentoFromTicket = '')
  {
    $usuario = Auth::user();
    $departmentUserSession = $usuario->departamentoGeneral->departamento->nombre_departamento;
    $role = strtolower(trim($usuario->rol->nombreRol));


    if ($role === 'master' || $role === 'administrador') {
      $filter->filterByStates(['Pendiente', 'Retrasado', 'Completado']);
      return $filter;
    }

    if ($origin === 'mantenimientoExterno' || $origin === 'tecnologiaExterno' || $origin === 'tickets') {
      $filter->filterByStates(['Pendiente', 'Retrasado', 'Completado']);
      return $filter;
    }

    if ($departmentUserSession !== $nombreDepartamentoFromTicket) {
      // filtro que devuelve los tickets del usuario logueado con respecto al origen
      $filter->filterByOwner($usuario->idUsuario);
      $filter->filterByStates(['Pendiente', 'Retrasado', 'Completado']);
      return $filter;
    }

    if ($role === 'departamental') {
      $filter->filterByStates(['Pendiente', 'Retrasado']);
      return $filter;
    }

    if ($role === 'anfitrion') {
      $filter->filterByResponsible($usuario->idUsuario);
      $filter->filterByStates(['Retrasado']);
      return $filter;
    }

    return $filter;
  }
}
