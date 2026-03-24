<?php

namespace App\Http\Controllers;

use App\Models\ModuloTi;
use App\Models\Usuario;
use App\Models\HabitacionLugar;
use App\Models\Etiqueta;
use App\Traits\DateTimeConvert;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;

class TecnologiaController extends Controller
{
  use DateTimeConvert;

    // Mostrar vista de ticketsTi con filtros
public function index(Request $request)
{
    $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
    $idUser = Auth::id();
    $usuario = Usuario::find($idUser);
    $usuarioDepartamento = $usuario->departamento->nombre_departamento;
    $moduleRedirect= $request->input('origin', 'tecnologiaExterno'); 

    return view('tecnologia.index', compact('usuarioDepartamento', 'idUser', 'moduleRedirect'));
}

    public function diagramaGantt()
    {
        return view('tecnologia.diagrama_gantt');
    }

    public function apiGanttPreventivo()
    {
        return response()->json([]);
    }

// Método para visualizar un ticket TI reutilizando la lógica de obtenerTicketsTi
public function visualizarTicketTi($idModuloTi)
{
    $filters = [
        'idModuloTi' => $idModuloTi,
    ];
    $ticket = ModuloTi::getTickets($filters)->first(); 

    if (!$ticket) {
        return response()->json(['error' => 'Ticket no encontrado'], 404);
    }


    return response()->json(['ticket' => $ticket]);
}

   // Función para contar los estados de los ticketsTi o registros
   private function contarEstados($ticketsTi)
   {
       $statusCounts
       = [
           'total' => $ticketsTi->count(),
           'Pendiente' => 0,
           'En progreso' => 0,
           'Completado' => 0,
           'Retrasado' => 0,
           'Cerrado' => 0,
       ];

       foreach ($ticketsTi as $ticketTi) {
           if (isset($statusCounts[$ticketTi->estatusTi])) {
               $statusCounts[$ticketTi->estatusTi]++;
           }
       }

       return $statusCounts;
   }

     // Actualizar el estatus de los ticketsTi según el tiempo de etiqueta
     public function actualizarEstatus()
     {
         $ticketsTi = ModuloTi::whereIn('estatusTi', ['Pendiente', 'En progreso'])->get();
 
         foreach ($ticketsTi as $ticketTi) {
             $tiempoEtiqueta = $ticketTi->etiqueta->tiempoEtiqueta;
             $fCreacion = new \DateTime($ticketTi->fCreacionTi);
             $ahora = new \DateTime();
 
             $interval = $fCreacion->diff($ahora);
             $minutosTranscurridos = ($interval->days * 24 * 60) + ($interval->h * 60) + $interval->i;
 
             if ($minutosTranscurridos >= $tiempoEtiqueta) {
                 $ticketTi->estatusPrevioTi = $ticketTi->estatusTi;  // Guardar el estatus actual como estatus previo
                 $ticketTi->estatusTi = 'Retrasado';  // Actualizar el estatus a 'Retrasado'
                 $ticketTi->save();
             }
         }
     } 
    
    // Método para mostrar el formulario de creación de tickets
    public function create(Request $request)
    {
        $idUser = Auth::id();
        $usuario = Usuario::find($idUser);
        $usuarioDepartamento = $usuario->departamento->nombre_departamento;
        $optionSelected = $request->input('origin', 'tecnologiaExterno');

        $habitaciones = HabitacionLugar::all();
        return view('tecnologia.create', compact('habitaciones', 'usuarioDepartamento', 'idUser', 'optionSelected'));
    }

    public function store(Request $request)
{
    try {
        // Validación de los campos necesarios
        $validated = $request->validate([
            'idHL' => 'required|exists:habitacionlugar,idHL',
            'etiquetaTi' => 'required|exists:etiqueta,idEtiqueta',
            'prioridadTi' => 'required|string',
            'comentarioTi' => 'nullable|string|max:500', // Campo opcional
        ]);

        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

        
        if (!$unidadId) {
            return back()->withErrors(['error' => 'No se encontró una unidad válida.']);
        }

        // Crear el nuevo ticket con datos validados
        $ticketTi = new ModuloTi([
            'folioTi' => $this->generarFolioTi($unidadId),
            'estatusTi' => 'Pendiente',
            'prioridadTi' => $validated['prioridadTi'],
            'fCreacionTi' => now(),
            'etiqueta_idEtiqueta' => $validated['etiquetaTi'],
            'usuario_idUsuario' => Auth::id(),
            'habitacionLugar_idHL' => $validated['idHL'],
            'comentarioTi' => $request->input('comentarioTi'), // Guardar comentario opcional
            'tipo' => $request->input('tipoTrabajo','Correctivo')
        ]);

        $ticketTi->save();

        return redirect()->route('tecnologia.index')->with('message', 'Ticket TI creado correctamente');
    } catch (\Exception $e) {
        return back()->withErrors(['error' => 'Hubo un problema al crear el ticket: ' . $e->getMessage()]);
    }
}

    // Método para generar el folio del ticket basado en la unidad
    private function generarFolioTi($unidadId)
    {

        // Obtener el nombre o inicial de la unidad para personalizar el folio
        $unidad = DB::table('unidad')->where('idUnidad', $unidadId)->first();

        if (!$unidad) {
            return null;
        }

        $prefix = 'T' . substr(now()->year, -2); // Prefijo 'T' seguido de los últimos dos dígitos del año

        // Buscar el último ticket creado en esa unidad
        $lastTicketTi = ModuloTi::whereHas('habitacionlugar.area', function ($query) use ($unidadId) {
            $query->where('unidad_idUnidad', $unidadId);
        })->orderBy('idModuloTi', 'desc')->first();

        // Si existe un ticket previo, incrementamos el folio
        if ($lastTicketTi) {
            $lastFolio = (int) substr($lastTicketTi->folioTi, strlen($prefix));
            return $prefix . str_pad($lastFolio + 1, 5, '0', STR_PAD_LEFT);
        }

        return $prefix . '00001';
    }

    public function asignarAnfitrion($idModuloTi)
    {
        $ticket = ModuloTi::findOrFail($idModuloTi);
    
        // Obtener el nombre del departamento de la etiqueta, accediendo a través de la relación `departamento`
        $departamentoEtiqueta = $ticket->etiqueta->departamentoTicket->departamento->nombre_departamento ?? 'Departamento no disponible';
    
        // Reutilizamos las funciones para definir prioridad y estatus CSS
        $clasePrioridad = $this->getClasePrioridad($ticket->prioridadTi);
        $colorEstatus = $this->getColorEstatus($ticket->estatusTi);
    
        return view('tecnologia.asignarAnfitrion', compact('ticket', 'clasePrioridad', 'colorEstatus', 'departamentoEtiqueta'));
    }

    // Asignar anfitrión al ticket
public function asignarAnfitrionStore(Request $request)
{
    $request->validate([
        'anfitrionTi' => 'required|string',
        'idModuloTi' => 'required|exists:moduloti,idModuloTi', // Cambié idModuloTicket a idModuloTi
    ]);

    $ticketTi = ModuloTi::findOrFail($request->idModuloTi);
    $ticketTi->estatusTi = 'En progreso';
    $ticketTi->usuarioAsignadoTi = $request->anfitrionTi; // Asegúrate de que el campo en la base de datos se llame usuarioAsignado
    $ticketTi->save();

    return redirect()->route('tecnologia.index', ['origin' => 'tecnologiaInterno'])->with('message', 'Anfitrión asignado correctamente.');
}

 // Mostrar la vista de completar un ticket
public function completarTicket($idModuloTi)
{
    $ticket = ModuloTi::findOrFail($idModuloTi);

    // Obtener el nombre del departamento de la etiqueta, accediendo a través de la relación `departamento`
    $departamentoEtiqueta = $ticket->etiqueta->departamentoTicket->departamento->nombre_departamento ?? 'Departamento no disponible';

    // Reutilizamos las funciones para definir prioridad y estatus CSS
    $clasePrioridad = $this->getClasePrioridad($ticket->prioridadTi);
    $colorEstatus = $this->getColorEstatus($ticket->estatusTi);

    // Aseguramos pasar la variable $departamentoEtiqueta a la vista
    return view('tecnologia.completar', compact('ticket', 'clasePrioridad', 'colorEstatus', 'departamentoEtiqueta'));
}


// Completar el ticket
public function completarTicketStore(Request $request)
{

    // Validación de entrada
    $validatedData = $request->validate([
        'idModuloTi' => 'required|exists:moduloti,idModuloTi',
        'comentarioFinalTi' => 'nullable|string|max:200',
    ]);


    // Obtener el ticket
    $ticket = ModuloTi::findOrFail($validatedData['idModuloTi']);

    // Marcar el ticket como completado y calcular el tiempo de producción
    $fTicketCompletado = now();
    $tiempoProduccionSegundos = $ticket->fCreacionTi->diffInSeconds($fTicketCompletado);
    $tiempoProduccionFormatted = gmdate('H:i:s', $tiempoProduccionSegundos);

    // Actualizar los campos del ticket
    $ticket->estatusTi = 'Completado';
    $ticket->fCompletadoTi = $fTicketCompletado;
    $ticket->tiempoProduccionTi = $tiempoProduccionFormatted;

    Log::info('Campos de ticket actualizados antes de guardar', [
        'estatusTi' => $ticket->estatusTi,
        'fCompletadoTi' => $ticket->fCompletadoTi,
        'tiempoProduccionTi' => $ticket->tiempoProduccionTi,
    ]);

          // Guardar el comentarioFinalMantenimiento si está presente
          if ($request->filled('comentarioFinalTi')) {
            $ticket->comentarioFinalTi = $request->comentarioFinalTi;
        }

    // Intentar guardar el ticket en la base de datos
    try {
        $ticket->save();
    } catch (\Exception $e) {
        return back()->withErrors(['error' => 'No se pudo completar el ticket.']);
    }

    // Redirigir si todo fue exitoso
    return redirect()->route('tecnologia.index', ['origin' => 'tecnologiaInterno'])->with('message', 'Ticket completado correctamente.');
}

 // Mostrar la vista para cerrar un ticket
 public function cerrarTicket($idModuloTi)
{
    // Buscar el ticket por ID
    $ticket = ModuloTi::with('etiqueta.departamentoTicket.departamento')->findOrFail($idModuloTi);

    // Obtener el nombre del departamento de la etiqueta
    $departamentoEtiqueta = $ticket->etiqueta->departamentoTicket->departamento->nombre_departamento ?? 'Departamento no disponible';

    // Reutilizar funciones para definir prioridad y estatus CSS
    $clasePrioridad = $this->getClasePrioridad($ticket->prioridadTi);
    $colorEstatus = $this->getColorEstatus($ticket->estatusTi);

    // Retornar la vista de cerrar ticket con los datos del ticket
    return view('tecnologia.cerrar', compact('ticket', 'clasePrioridad', 'colorEstatus', 'departamentoEtiqueta'));
}


 // Almacenar el cierre del ticket en la base de datos
 public function cerrarTicketStore(Request $request)
 {
     // Validación de los campos
     $request->validate([
         'idModuloTi' => 'required|exists:moduloti,idModuloTi',
     ]);
 
     // Obtener el ticket
     $ticket = ModuloTi::findOrFail($request->idModuloTi);
 
     // Actualizar el estado del ticket a 'Cerrado'
     $ticket->estatusTi = 'Cerrado';
     $ticket->save();
 
     // Redirigir al listado de tickets con un mensaje de éxito
     return redirect()->route('tecnologia.index',['origin' => 'tecnologiaInterno'])->with('message', 'Ticket cerrado correctamente.');
 }

 public function consultarEstadisticas(Request $request)
 {
     $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
 
     $fechaInicio = $request->input('fechaInicio', date('Y-m-01'));
     $fechaFin = $request->input('fechaFin', date('Y-m-t'));
     $habitacionHuesped = $request->input('habitacionHuesped', 0);
     $etiquetaTicket = $request->input('etiquetaTicket', 0);
     $moduleRedirect= $request->input('origin', 'tecnologiaExterno'); 
     $query = ModuloTi::with(['habitacionlugar', 'etiqueta'])
         ->whereBetween('fCreacionTi', [$fechaInicio, $fechaFin])
         ->where('estatusTi', 'Cerrado')
         ->whereHas('habitacionlugar.area.unidad', function ($q) use ($unidadId) {
             $q->where('idUnidad', $unidadId);
         });
 
     if ($habitacionHuesped != 0) {
         $query->where('habitacionLugar_idHL', $habitacionHuesped);
     }
     if ($etiquetaTicket != 0) {
         $query->where('etiqueta_idEtiqueta', $etiquetaTicket);
     }
 
     $ticketsTi = $query->orderBy('idModuloTi', 'desc')->get();
 
     // Verificar si no hay resultados
     if ($ticketsTi->isEmpty()) {
         return view('tecnologia.estadisticas', [
             'tickets' => [],
             'estadisticas' => [],
             'mensaje' => 'No se han encontrado resultados.',
             'fechaInicio' => $fechaInicio,
             'fechaFin' => $fechaFin,
             'habitacionHuesped' => $habitacionHuesped,
             'etiquetaTicket' => $etiquetaTicket,
             'habitaciones' => HabitacionLugar::all(),
             'etiquetas' => Etiqueta::all(),
             'moduleRedirect' => $moduleRedirect,
         ]);
     }
 
     $estadisticas = $this->calcularEstadisticas($ticketsTi);
 
     return view('tecnologia.estadisticas', [
         'tickets' => $ticketsTi,
         'estadisticas' => $estadisticas,
         'fechaInicio' => $fechaInicio,
         'fechaFin' => $fechaFin,
         'habitacionHuesped' => $habitacionHuesped,
         'etiquetaTicket' => $etiquetaTicket,
         'habitaciones' => HabitacionLugar::all(),
         'etiquetas' => Etiqueta::all(),
         'moduleRedirect' => $moduleRedirect,
     ]);
 }
 public function tecnologiaEstadisticas(Request $request){
    $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

    $fechaInicio = $request->input('fechaInicio', date('Y-m-01'));
    $fechaFin = $request->input('fechaFin', date('Y-m-t'));
    $habitacionHuesped = $request->input('habitacionHuesped', 0);
    $etiquetaTicket = $request->input('etiquetaTicket', 0);

    $query = ModuloTi::with(['habitacionlugar', 'etiqueta'])
        ->whereBetween('fCreacionTi', [$fechaInicio, $fechaFin])
        ->where('estatusTi', 'Cerrado')
        ->whereHas('habitacionlugar.area.unidad', function ($q) use ($unidadId) {
            $q->where('idUnidad', $unidadId);
        });

    if ($habitacionHuesped != 0) {
        $query->where('habitacionLugar_idHL', $habitacionHuesped);
    }
    if ($etiquetaTicket != 0) {
        $query->where('etiqueta_idEtiqueta', $etiquetaTicket);
    }

    $ticketsTi = $query->get();
    return response()->json($ticketsTi);
 }
    // Método para calcular estadísticas
    public function calcularEstadisticas($ticketsTi)
    {
        $totalTiempoProductivo = 0;
        $totalTiempoEstimado = 0;
        $totalRegistros = $ticketsTi->count(); // Contar el total de tickets
    
        foreach ($ticketsTi as $ticketTi) {
            $tiempoProductivo = explode(':', $ticketTi->tiempoProduccionTi);
            $horas = isset($tiempoProductivo[0]) ? (int) $tiempoProductivo[0] : 0;
            $minutos = isset($tiempoProductivo[1]) ? (int) $tiempoProductivo[1] : 0;
            $segundos = isset($tiempoProductivo[2]) ? (int) $tiempoProductivo[2] : 0;
    
            $totalTiempoProductivo += ($horas * 3600) + ($minutos * 60) + $segundos;
            $totalTiempoEstimado += $ticketTi->etiqueta->tiempoEtiqueta * 60;
        }


           //    Tiempos totales convertidos en horas y minutos
           $totalHoursMinsProductivo =$this->convertToHoursMins($totalTiempoProductivo, '%02d:%02d:%02d');
           $totalHoursMinsEstimado = $this->convertToHoursMins($totalTiempoEstimado, '%02d:%02d:%02d');

           $promedioTiempoProductivo = $totalRegistros > 0 ? $totalTiempoProductivo / $totalRegistros : 0;
           $promedioTiempoEstimado = $totalRegistros > 0 ? $totalTiempoEstimado / $totalRegistros : 0;
          //  Se mide de manera inversa para obtener el porcentaje de eficiencia ya que los tiempos de productividad son mayores a los tiempos estimados
           $porcentajeCumplimiento =  $totalTiempoProductivo > 0 
           ? min(($totalTiempoEstimado / $totalTiempoProductivo) * 100, 100) 
           : 0;

            // convertir promedios a horas, minutos y segundos
          $promedioHoursMinsProductivo = $this->convertToHoursMins($promedioTiempoProductivo, '%02d:%02d:%02d');
          $promedioHoursMinsEstimado = $this->convertToHoursMins($promedioTiempoEstimado, '%02d:%02d:%02d');

    
        return [
            'totalRegistros' => $totalRegistros,
            'totalTiempoActivo' =>$totalHoursMinsProductivo,
            'totalTiempoEstimado' => $totalHoursMinsEstimado,
            'promedioTiempoProductivo' => $promedioHoursMinsProductivo,
            'promedioTiempoEstimado' => $promedioHoursMinsEstimado,
            'porcentajeCumplimiento' => $porcentajeCumplimiento,
        ];
    }    

    // Exportar estadísticas a Excel
   // Exportar estadísticas a Excel para tickets de tecnología
public function exportExcel(Request $request)
{
    $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

    if (!$unidadId) {
        return redirect()->route('login')->withErrors('No se ha encontrado una unidad válida.');
    }
    // Fechas de inicio y fin aplicadas por el usuario
    $fechaInicio = $request->input('fechaInicio', date('Y-m-01'));
    $fechaFin = $request->input('fechaFin', date('Y-m-t'));
    $fechaInicioParseada = Carbon::parse($fechaInicio)->startOfDay();
    $fechaFinParseada = Carbon::parse($fechaFin)->endOfDay();
    // Filtros adicionales
    $habitacionHuesped = $request->input('habitacionHuesped', 0);
    $etiquetaTicket = $request->input('etiquetaTicket', 0);
    $tipoWorkOrder = $request->input('tipo');
    // Construir la consulta de tickets de tecnología
    $query = ModuloTi::with(['habitacionlugar', 'etiqueta'])
        ->whereBetween('fCreacionTi', [$fechaInicioParseada, $fechaFinParseada])
        ->when(!empty($tipoWorkOrder), function ($query) use ($tipoWorkOrder) {
            $query->where('tipo', $tipoWorkOrder);
        })
        ->where('estatusTi', 'Cerrado')
        ->whereHas('habitacionlugar.area.unidad', function ($q) use ($unidadId) {
            $q->where('idUnidad', $unidadId);
        });

    // Aplicar filtros adicionales si están seleccionados
    if ($habitacionHuesped != 0) {
        $query->where('habitacionLugar_idHL', $habitacionHuesped);
    }
    if ($etiquetaTicket != 0) {
        $query->where('etiqueta_idEtiqueta', $etiquetaTicket);
    }

    // Obtener los tickets
    $ticketsTi = $query->get();

    // Calcular estadísticas generales
    $calculatedStatistics = $this->calcularEstadisticas($ticketsTi);
    $totalTickets = count($ticketsTi);
    $totalTiempoProductivo = $ticketsTi->sum(function ($ticket) {
        $parts = explode(':', $ticket->tiempoProduccionTi);
        return ($parts[0] * 3600) + ($parts[1] * 60) + $parts[2];
    });

    $totalTiempoEstimado = $ticketsTi->sum(function ($ticket) {
        return $ticket->etiqueta->tiempoEtiqueta * 60;
    });

    // Calcular el porcentaje de cumplimiento
    $porcentajeCumplimiento = $totalTiempoEstimado > 0 ? ($totalTiempoProductivo / $totalTiempoEstimado) * 100 : 0;

    // Crear el archivo Excel
    $spreadsheet = new Spreadsheet();
    $sheet = $spreadsheet->getActiveSheet();

    // Información general
    $sheet->setCellValue('A1', 'Unidad:')
          ->setCellValue('B1', session('nombreUnidad'))
          ->setCellValue('A2', 'Fecha Inicio:')
          ->setCellValue('B2', $fechaInicio)
          ->setCellValue('A3', 'Fecha Fin:')
          ->setCellValue('B3', $fechaFin)
          ->setCellValue('A4', 'Total de Tickets:')
          ->setCellValue('B4', $calculatedStatistics['totalRegistros'])
          ->setCellValue('A5', 'Tiempo Productivo Total:')
          ->setCellValue('B5', $calculatedStatistics['totalTiempoActivo'])
          ->setCellValue('A6', 'Promedio de Tiempo Productivo:')
          ->setCellValue('B6', $calculatedStatistics['promedioTiempoProductivo'])
          ->setCellValue('A7', 'Promedio de Tiempo Esperado:')
          ->setCellValue('B7', $calculatedStatistics['promedioTiempoEstimado'])
          ->setCellValue('A8', 'Porcentaje de Cumplimiento:')
          ->setCellValue('B8', $calculatedStatistics['porcentajeCumplimiento'] . '%');

    // Encabezados de la tabla de resultados
    $sheet->setCellValue('A10', 'Folio')
          ->setCellValue('B10', 'Habitación')
          ->setCellValue('C10', 'Etiqueta')
          ->setCellValue('D10', 'Fecha Creación')
          ->setCellValue('E10', 'Hora Creación')
          ->setCellValue('F10', 'Fecha de Cierre')
          ->setCellValue('G10', 'Hora de Cierre')
          ->setCellValue('H10', 'Tiempo Productivo')
          ->setCellValue('I10', 'Tiempo Esperado')
          ->setCellValue('J10', 'Tipo de trabajo')
          ;

    // Rellenar los datos de los tickets filtrados
    foreach ($ticketsTi as $index => $ticket) {
        $row = $index + 11;
        $sheet->setCellValue('A' . $row, $ticket->folioTi)
              ->setCellValue('B' . $row, $ticket->habitacionlugar->nombreHL)
              ->setCellValue('C' . $row, $ticket->etiqueta->nombreEtiqueta)
              ->setCellValue('D' . $row, $ticket->fCreacionTi->format('Y-m-d'))
              ->setCellValue('E' . $row, $ticket->fCreacionTi->format('H:i:s'))
              ->setCellValue('F' . $row, optional($ticket->fCompletadoTi)->format('Y-m-d'))
              ->setCellValue('G' . $row, optional($ticket->fCompletadoTi)->format('H:i:s'))
              ->setCellValue('H' . $row, $ticket->tiempoProduccionTi)
              ->setCellValue('I' . $row, $ticket->etiqueta->tiempoEtiqueta)
              ->setCellValue('J' . $row, $ticket->tipo)
              ;
    }

    // Asignar nombre personalizado al archivo Excel
    $fileName = 'Reporte_Tickets_Tecnologia_' . substr(session('nombreUnidad'), 0, 3) . '_' . now()->format('Ymd_His') . '.xlsx';

    // Guardar el archivo y devolverlo como descarga
    $writer = new Xlsx($spreadsheet);
    $writer->save($fileName);
    ob_clean(); // Limpiar buffer existente
    return response()->download($fileName)->deleteFileAfterSend(true);
}

      // Funciones reutilizables para clases CSS
      public function getClasePrioridad($prioridad)
      {
          switch ($prioridad) {
              case 'Baja': return 'prioridad-baja';
              case 'Media': return 'prioridad-media';
              case 'Alta': return 'prioridad-alta';
              default: return 'prioridad-desconocida';
          }
      }
  
      private function getColorEstatus($estatus)
      {
          switch ($estatus) {
              case 'Pendiente': return 'pendiente';
              case 'En progreso': return 'enProgreso';
              case 'Completado': return 'completado';
              case 'Retrasado': return 'retrasado';
              case 'Cerrado': return 'cerrado';
              default: return 'desconocido';
          }
      }
}
