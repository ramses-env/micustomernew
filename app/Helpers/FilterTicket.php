<?php

namespace App\Helpers;

use DateTime;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class FilterTicket
{
  protected Collection $tickets;
  protected array $attributeMap;

  public function __construct(Collection $tickets, string $tipo)
  {
    $this->tickets = $tickets;
    $this->attributeMap = self::getMapping($tipo);
  }
  /**
   * Retorna el mapeo de atributos según el tipo de ticket.
   */
  public static function getMapping(string $tipo): array
  {
    $mappings = [
      'mantenimientoInterno' => [
        'fechaCreacion' => 'fCreacionMantenimiento',
        'unidadId' => 'unidad_idUnidad',
        'folio' => 'folioMantenimiento',
        'prioridad' => 'prioridadMantenimiento',
        'estatus' => 'estatusMantenimiento',
        'idOwnerUser' => 'usuario_idUsuario',
        'idResponsibleUser' => 'usuarioAsignadoMantenimiento',
        'fechaProgramada' => 'fCompromisoMantenimiento',
      ],
      'tecnologiaInterno' => [
        'fechaCreacion' => 'fCreacionTi',
        'unidadId' => 'unidad_idUnidad',
        'folio' => 'folioTi',
        'idOwnerUser' => 'usuario_idUsuario',
        'idResponsibleUser' => 'usuarioAsignadoTi',
        'prioridad' => 'prioridadTi',
        'estatus' => 'estatusTi',
        'fechaProgramada' => null,
      ],
      'tickets' => [
        'fechaCreacion' => 'fCreacionTicket',
        'unidadId' => 'unidad_idUnidad',
        'folio' => 'folioTicket',
        'prioridad' => 'prioridadTicket',
        'estatus' => 'estatusTicket',
        'idOwnerUser' => 'usuario_idUsuario',
        'idResponsibleUser' => 'usuarioAsignadoTicket',
        'fechaProgramada' => 'fecha_programada',
      ],
      'mantenimientoExterno' => [
        'fechaCreacion' => 'fCreacionTicket',
        'unidadId' => 'unidad_idUnidad',
        'folio' => 'folioTicket',
        'prioridad' => 'prioridadTicket',
        'estatus' => 'estatusTicket',
        'idOwnerUser' => 'usuario_idUsuario',
        'idResponsibleUser' => 'usuarioAsignadoTicket',
        'fechaProgramada' => 'fecha_programada',
      ],
      'tecnologiaExterno' => [
        'fechaCreacion' => 'fCreacionTicket',
        'unidadId' => 'unidad_idUnidad',
        'folio' => 'folioTicket',
        'prioridad' => 'prioridadTicket',
        'estatus' => 'estatusTicket',
        'idOwnerUser' => 'usuario_idUsuario',
        'idResponsibleUser' => 'usuarioAsignadoTicket',
        'fechaProgramada' => 'fecha_programada',
      ],
    ];

    return $mappings[$tipo] ?? [];
  }
  /**
   * Obtener el valor correcto de un atributo, considerando el mapeo.
   */
  protected function getAttribute($ticket, $attribute)
  {
    $mappedAttribute = $this->attributeMap[$attribute] ?? $attribute;
    return $ticket->{$mappedAttribute} ?? null;
  }

  /**
   * Filtrar tickets por fecha de creación.
   */
  public function filterByDate(string $fechaInicio, string $fechaFin): Collection
  {
    return $this->tickets->filter(function ($ticket) use ($fechaInicio, $fechaFin) {
      $fecha = $this->getAttribute($ticket, 'fechaCreacion');
      return $fecha && $fecha >= $fechaInicio && $fecha <= $fechaFin;
    });
  }

  private function getClasePrioridad($prioridad)
  {
      switch ($prioridad) {
          case 'Baja': return 'prioridad-baja';
          case 'Media': return 'prioridad-media';
          case 'Alta': return 'prioridad-alta';
          default: return 'prioridad-desconocida';
      }
  }

  public function addClasePrioridad()
  {
    $this->tickets = $this->tickets->map(function ($ticket) {
      $ticket->clasePrioridad = $this->getClasePrioridad($this->getAttribute($ticket, 'prioridad'));
      return $ticket;
    });
  }

  /**
   * Obtener los tickets filtrados.
   */
  public function getTickets(): array
  {
    return $this->tickets->toArray();
  }

  public function filterByStates($states): void
  {

    $this->tickets = $this->tickets->filter(function ($ticket) use ($states) {
      $statusTicket = $this->getAttribute($ticket, 'estatus');
      return in_array($statusTicket, $states);
    });
  }
  public function allTicketsBeforeToday(): Collection
  {
    $today = new DateTime();
    return $this->tickets->filter(function ($ticket) use ($today) {
      $dateTicket = new DateTime($this->getAttribute($ticket, 'fechaCreacion'));
      if ($dateTicket->format('Y-m-d') === $today->format('Y-m-d')) {
        return false;
      }
      return true;
    });
  }

  public function statesCounter()
  {
    $count = $this->tickets->count();
    $statusCounts = [
      'total' => $count,
      'Pendiente' => 0,
      'En progreso' => 0,
      'Completado' => 0,
      'Retrasado' => 0,
      'Cerrado' => 0,
    ];
    foreach ($this->tickets as $ticket) {
      $statusTicket = $this->getAttribute($ticket, 'estatus');
      if (isset($statusCounts[$statusTicket])) {
        $statusCounts[$statusTicket]++;
      }
    }
    return $statusCounts;
  }
  
 public function excludeDepartments($excludedDepartments = ['mantenimiento', 'tecnología']): void
  {
    // convert array to lowercase
    $excludedDepartments = array_map('mb_strtolower', $excludedDepartments);
    
    $this->tickets = $this->tickets->filter(function ($ticket) use ($excludedDepartments) {
      return !in_array(mb_strtolower($ticket->nombreDepartamentoTicket), $excludedDepartments);
    });
  }

  public function orderStatus()
  {
    $filteredTickets = $this->tickets->toArray();
    // Define el orden deseado
    $order = ['Retrasado', 'Completado', 'En proceso', 'Pendiente', 'Completado'];
    usort($filteredTickets, function ($a, $b) use ($order) {
      $estatusTicketA =  $this->getAttribute($a, 'estatus');
      $estatusTicketB =  $this->getAttribute($b, 'estatus');
      $aStatusIndex = array_search($estatusTicketA, $order);
      $bStatusIndex = array_search($estatusTicketB, $order);

      // Si ambos estados están en el orden definido
      if ($aStatusIndex !== false && $bStatusIndex !== false) {
        return $aStatusIndex <=> $bStatusIndex;
      }

      // Si solo uno está en el orden definido, el que está en el orden tiene prioridad
      if ($aStatusIndex !== false) return -1;
      if ($bStatusIndex !== false) return 1;

      // Si ninguno está en el orden definido, mantener el orden original
      return 0;
    });

    $this->tickets = collect($filteredTickets);
  }

  /**
   * Orders tickets by date. It's important the tickets contain dates like "keys" on the array.
   *
   * This private function sorts the tickets based on their date.
   *
   * @return void
   */
  public function orderByDate()
  {
    $tickets = $this->tickets->toArray();
    $fechas = array_keys($tickets);
    $newTickets = [];
    usort($fechas, function ($a, $b) {
      return strtotime($a) - strtotime($b);
    });
    foreach ($fechas as $fecha) {
      $newTickets[$fecha] = $tickets[$fecha];
    }
    foreach ($newTickets as $fecha => $tickets) {
      usort($tickets, function ($a, $b) {
        $fechaProgramadaA = $this->getAttribute($a, 'fechaProgramada');
        $fechaCreacionA = $this->getAttribute($a, 'fechaCreacion');
        $fechaProgramadaB = $this->getAttribute($b, 'fechaProgramada');
        $fechaCreacionB = $this->getAttribute($b, 'fechaCreacion');
        $dateA = $fechaProgramadaA ? new DateTime($fechaProgramadaA) : new DateTime($fechaCreacionA);
        $dateB = $fechaProgramadaB ? new DateTime($fechaProgramadaB) : new DateTime($fechaCreacionB);
        return $dateA <=> $dateB;
      });
      $newTickets[$fecha] = $tickets;
    }
    $this->tickets = collect($newTickets);
  }
  public function groupTickets()
  {
    $groupedTickets = [];
    foreach ($this->tickets as $ticket) {
      $fechaProgramada = $this->getAttribute($ticket, 'fechaProgramada');
      $fechaCreacion = $this->getAttribute($ticket, 'fechaCreacion');
      // $status = $ticket->estatusTicket; // Estado del ticket (retrasado, completado, etc.)
      $date = $fechaProgramada
        ? (new DateTime($fechaProgramada))->format('Y-m-d')
        : (new DateTime($fechaCreacion))->format('Y-m-d'); // 
      // Agrupa los tickets por fecha
      $groupedTickets[$date][] = $ticket;
    }

    $this->tickets = collect($groupedTickets);
  }

  public function filterByOwner($idOwnerUser): void
  {
    $this->tickets = $this->tickets->filter(function ($ticket) use ($idOwnerUser) {
      return $this->getAttribute($ticket, 'idOwnerUser') === $idOwnerUser;
    });
  }

  public function filterByResponsible($idResponsibleUser): void
  {
    $this->tickets = $this->tickets->filter(function ($ticket) use ($idResponsibleUser) {
      return $this->getAttribute($ticket, 'idResponsibleUser') == $idResponsibleUser;
    });
  }
}
