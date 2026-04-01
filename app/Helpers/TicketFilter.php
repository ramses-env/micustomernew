<?php

namespace App\Helpers;

use DateTime;
use Illuminate\Support\Facades\DB;

class TicketFilter
{
    public static function filterTickets($tickets, $isRangeActive, $fechaInicio = null, $fechaFin = null)
    {
        $filteredTickets = [];
        $today = new DateTime();

        foreach ($tickets as $ticket) {
            if (!$isRangeActive) {
                if (self::isFutureOrTodayEvent($ticket, $today)) {
                    $filteredTickets[] = $ticket;
                }
                continue;
            }
            if (self::isInRange($ticket, $fechaInicio, $fechaFin)) {
                $filteredTickets[] = $ticket;
                continue;
            }
        }
        return $filteredTickets;
    }
    public static function filterDelayedOrCompletedTickets($tickets)
    {
        $filteredTickets = [];
        foreach ($tickets as $ticket) {
            if (self::isDelayedOrCompleted($ticket)) {
                $filteredTickets[] = $ticket;
                continue;
            }
        }
        return $filteredTickets;
    }
    public static function orderTicketsDelayed($tickets)
    {
        $filteredTickets = [];

        $filteredTickets = self::orderStatus($tickets);
        // Agrupar
        $filteredTickets = self::groupTickets($filteredTickets);
        // Ordenar por fecha 
        $filteredTickets = self::orderByDate($filteredTickets);
        return $filteredTickets;
    }
    private static function isFutureOrTodayEvent($ticket, $today)
    {
        $dateProgrammedTicket = $ticket->fecha_programada ? new DateTime($ticket->fecha_programada) : null;
        $dateCreatedTicket = $ticket->fCreacionTicket ? new DateTime($ticket->fCreacionTicket) : null;
        // Si la fecha programada no es nula y es igual o posterior a hoy
        if (
            $dateProgrammedTicket && ($today->format('Y-m-d') <= $dateProgrammedTicket->format('Y-m-d'))
        ) {
            return true;
        }

        if ($dateCreatedTicket && $today->format('Y-m-d') === $dateCreatedTicket->format('Y-m-d')) {
            return true;
        }

        return false;
    }
    private static function isInRange($ticket, $fechaInicio, $fechaFin)
    {
        $dateProgrammedTicket = $ticket->fecha_programada ? new DateTime($ticket->fecha_programada) : null;
        $dateCreatedTicket = $ticket->fCreacionTicket ? new DateTime($ticket->fCreacionTicket) : null;

        if ($dateProgrammedTicket && $fechaInicio <= $dateProgrammedTicket->format('Y-m-d') && $fechaFin >= $dateProgrammedTicket->format('Y-m-d')) {
            return true;
        }
        // Si no hay fecha programada, mantener el ticket basado en su fecha de creación
        if ($dateCreatedTicket && $fechaInicio <= $dateCreatedTicket->format('Y-m-d') && $fechaFin >= $dateCreatedTicket->format('Y-m-d')) {
            return true;
        }

        return false;
    }

    private static function isDelayedOrCompleted($ticket)
    {
        $today = new DateTime();
        $statusTicket = $ticket->estatusTicket;
        $dateTicket = $ticket->fecha_programada ? new DateTime($ticket->fecha_programada) :  new DateTime($ticket->fCreacionTicket);

        if($dateTicket->format('Y-m-d') === $today->format('Y-m-d')){
            return false;
        }
        
        if ($statusTicket === 'Retrasado' || $statusTicket === 'Completado') {
            return true;
        }
        return false;
    }
    private static function orderStatus($filteredTickets)
    {
        // Define el orden deseado
        $order = ['Retrasado', 'Completado', 'En proceso', 'Pendiente', 'Completado'];
        usort($filteredTickets, function ($a, $b) use ($order) {
            $aStatusIndex = array_search($a->estatusTicket, $order);
            $bStatusIndex = array_search($b->estatusTicket, $order);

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
        return $filteredTickets;
    }
    private static function orderByDate($tickets)
    {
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
                $dateA = $a->fecha_programada ? new DateTime($a->fecha_programada) : new DateTime($a->fCreacionTicket);
                $dateB = $b->fecha_programada ? new DateTime($b->fecha_programada) : new DateTime($b->fCreacionTicket);
                return $dateA <=> $dateB;
            });
            $newTickets[$fecha] = $tickets;
        }
        return $newTickets;
    }
    private static function groupTickets($filteredTickets)
    {
        $groupedTickets = [];
        foreach ($filteredTickets as $ticket) {
            // $status = $ticket->estatusTicket; // Estado del ticket (retrasado, completado, etc.)
            $date = $ticket->fecha_programada
                ? (new DateTime($ticket->fecha_programada))->format('Y-m-d')
                : (new DateTime($ticket->fCreacionTicket))->format('Y-m-d'); // 
            // Agrupa los tickets por fecha
            $groupedTickets[$date][] = $ticket;
        }
        return $groupedTickets;
    }

    public static function statesCounter($tickets)
    {
        $newTickets = collect($tickets);  // Esto convierte el array en una colección.
        $count = $newTickets->count();
        $statusCounts = [
            'total' => $count,
            'Pendiente' => 0,
            'En progreso' => 0,
            'Completado' => 0,
            'Retrasado' => 0,
            'Cerrado' => 0,
        ];
        foreach ($tickets as $ticket) {
            if (isset($statusCounts[$ticket->estatusTicket])) {
                $statusCounts[$ticket->estatusTicket]++;
            }
        }
        return $statusCounts;
    }

    public static function excludeDepartments($tickets, $excludedDepartments = ['mantenimiento', 'tecnología']) 
    {
        return collect($tickets)->filter(function ($ticket) use ($excludedDepartments) {
            return !in_array(mb_strtolower($ticket->nombreDepartamentoTicket), $excludedDepartments);
        });
    }

    public static function byStatus($tickets, $status = [], $key)
    {
        $newTickets = collect($tickets);  // Esto convierte el array en una colección.
        $filteredTickets = $newTickets->filter(function ($ticket) use ($status, $key) {
            return in_array($ticket->$key, $status);
        });
        // Devolver en forma de array
        return $filteredTickets->values()->all();
      
    }

     public static function counterStates($tickets, $key)
    {
        $newTickets = collect($tickets);  // Esto convierte el array en una colección.
        $statusCounts = [
            'total' => $newTickets->count(),
            'Pendiente' => $newTickets->where($key, 'Pendiente')->count(),
            'En progreso' => $newTickets->where($key, 'En progreso')->count(),
            'Completado' => $newTickets->where($key, 'Completado')->count(),
            'Retrasado' => $newTickets->where($key, 'Retrasado')->count(),
            'Cerrado' => $newTickets->where($key, 'Cerrado')->count(),
            'Vencido' => $newTickets->where($key, 'Vencido')->count(),
        ];
        return $statusCounts;
    }

    public static function filterByProgrammedWindow($tickets)
    {
        $today = new DateTime();
        $filtered = collect($tickets)->filter(function ($ticket) use ($today) {
            return self::shouldShowByProgrammedWindow($ticket, $today);
        });
        return $filtered->values()->all();
    }

    private static function shouldShowByProgrammedWindow($ticket, $today)
    {
        $programmedDateStr = null;

        if (!empty($ticket->fecha_programada)) {
            $programmedDateStr = $ticket->fecha_programada;
        } elseif (!empty($ticket->fCompromisoMantenimiento)) {
            $programmedDateStr = $ticket->fCompromisoMantenimiento;
        } elseif (!empty($ticket->fCompromisoTi)) {
            $programmedDateStr = $ticket->fCompromisoTi;
        }

        if (isset($ticket->tipo) && mb_strtolower($ticket->tipo) === 'preventivo' && $programmedDateStr) {
            $programmed = new DateTime($programmedDateStr);
            $threshold = (clone $programmed)->modify('-24 hours');
            return $today >= $threshold;
        }
        if (isset($ticket->tipoTicket) && mb_strtolower($ticket->tipoTicket) === 'preventivo' && $programmedDateStr) {
            $programmed = new DateTime($programmedDateStr);
            $threshold = (clone $programmed)->modify('-24 hours');
            return $today >= $threshold;
        }
        return true;
    }
}
