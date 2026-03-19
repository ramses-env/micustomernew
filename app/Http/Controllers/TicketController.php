<?php

namespace App\Http\Controllers;

use App\Models\ModuloTicket;
use App\Models\Usuario;
use App\Models\HabitacionLugar;
use App\Models\Etiqueta;
use App\Models\DepartamentoTicket;
use App\Traits\DateTimeConvert;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log; // Asegúrate de importar Log
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;
use Carbon\Carbon;
use DateTime;
use App\Helpers\TicketFilter;

class TicketController extends Controller
{
    use DateTimeConvert;
    // Método para mostrar la vista de tickets con opción de filtro de fechas y búsqueda general
    public function index(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $idUser = Auth::id();
        $usuario = Usuario::find($idUser);
        $usuarioDepartamento = $usuario->departamento->nombre_departamento;
        if (!$unidadId) {
            return redirect()->route('login')->withErrors('No se ha encontrado una unidad válida.');
        }
        $this->actualizarEstatus(); // Actualizar el estatus de los tickets

        // Fechas de inicio y fin (si no se proporcionan, se utiliza el día actual)
        $fechaInicio = $request->input('fechaInicio', date('Y-m-d'));
        $fechaFin = $request->input('fechaFin', date('Y-m-d'));
        $isRangeActive = $request->input('fechaInicio') !== null && $request->input('fechaFin') !== null;

        // Obtener el término de búsqueda general
        $searchTerm = $request->input('searchTerm');

        // Obtener los tickets filtrados usando la función modular
        $tickets = $this->obtenerTickets($fechaInicio, $fechaFin, $unidadId, $searchTerm, null, $isRangeActive);
        
        $tickets = TicketFilter::filterByProgrammedWindow($tickets);
        $collection = collect($tickets);

        // Añadir la clase de prioridad a cada ticket
        $tickets = $collection->map(function ($ticket) {
            $ticket->clasePrioridad = $this->getClasePrioridad($ticket->prioridadTicket);
            return $ticket;
        });
        // Filtar para mostrar los eventos proximos en el dia actual a pesar de la fecha de creacion
        $filteredTickets = TicketFilter::filterTickets($tickets, $isRangeActive, $fechaInicio, $fechaFin);

        $filteredTickets = TicketFilter::excludeDepartments($filteredTickets);
        // Contar los estados de los tickets
        $statusCounts = TicketFilter::statesCounter($filteredTickets);
        $today = new \DateTime();
        // Retornar la vista con los tickets filtrados y los contadores de estado
        return view('tickets.index', compact(
            'filteredTickets',
            'statusCounts',
            'fechaInicio',
            'fechaFin',
            'searchTerm',
            'usuarioDepartamento',
            'today',
            'idUser'
        ));
    }

    // Método para obtener los tickets filtrados por unidad
    private function obtenerTickets($fechaInicio = null, $fechaFin = null, $unidadId = null, $searchTerm = null, $idModuloTicket = null, $isRangeActive = false)
    {
        $ahora = new \DateTime();

        $query = DB::table('moduloticket as mt')
            ->join('etiqueta as e', 'mt.etiqueta_idEtiqueta', '=', 'e.idEtiqueta')
            ->join('departamentoticket as dt', 'e.departamentoTicket_idDepartamento', '=', 'dt.idDepartamentoTicket')
            ->join('departamentos as d', 'dt.departamento_idDepartamento', '=', 'd.id_departamento') // Join con 'departamentos'
            ->join('usuario as u', 'mt.usuario_idUsuario', '=', 'u.idUsuario')
            ->leftJoin('usuario as u_asignado', 'mt.usuarioAsignadoTicket', '=', 'u_asignado.idUsuario')
            ->join('departamentogeneral as dg', 'u.departamentoGeneral_idDepartamentoGeneral', '=', 'dg.idDepartamentoGeneral')
            ->join('departamentos as dep', 'dg.departamento_idDepartamento', '=', 'dep.id_departamento') // Join adicional para 'departamentoGeneral'
            ->join('habitacionlugar as hl', 'mt.habitacionLugar_idHL', '=', 'hl.idHL')
            ->join('areas as a', 'hl.areas_idAreas', '=', 'a.idAreas')
            ->join('unidad as un', 'a.unidad_idUnidad', '=', 'un.idUnidad');
        if ($unidadId) {
            $query->where('un.idUnidad', '=', $unidadId);
        }

        // Filtrar por fechas
        if ($isRangeActive) {
            $query->where(function ($subQuery) use ($fechaInicio, $fechaFin) {
                $subQuery->whereBetween(DB::raw('DATE(mt.fecha_programada)'), [$fechaInicio, $fechaFin])
                    ->orWhereBetween(DB::raw('DATE(mt.fCreacionTicket)'), [$fechaInicio,   $fechaFin]);
            });
            // Asegura que solo haya registros únicos basados en el ID del ticket
            $query->distinct('mt.idModuloTicket');
            // Filtrar por término de búsqueda si se proporciona
            if (!empty($searchTerm)) {
                $query->where(function ($query) use ($searchTerm) {
                    $query->where('mt.nombreHuespedTicket', 'like', '%' . $searchTerm . '%')
                        ->orWhere('mt.folioTicket', 'like', '%' . $searchTerm . '%')
                        ->orWhere('mt.prioridadTicket', 'like', '%' . $searchTerm . '%')
                        ->orWhere('mt.estatusTicket', 'like', '%' . $searchTerm . '%')
                        ->orWhere('mt.usuarioAsignadoTicket', 'like', '%' . $searchTerm . '%')
                        ->orWhere('e.nombreEtiqueta', 'like', '%' . $searchTerm . '%')
                        ->orWhere(DB::raw("CONCAT(a.nombreArea, ' - ', hl.nombreHL)"), 'like', '%' . $searchTerm . '%')
                        ->orWhere(DB::raw("CONCAT(u_asignado.nombreUsuario, ' ', u_asignado.apPaternoUsuario)"), 'like', '%' . $searchTerm . '%')
                        ->orWhere('d.nombre_departamento', 'like', '%' . $searchTerm . '%');
                });
            }
            // Filtrar por unidad seleccionada
        } else if ($idModuloTicket) {
            // Filtrar por ID de ticket si es proporcionado
            $query->where('mt.idModuloTicket', '=', $idModuloTicket);
        } else {
            $query->where(function ($subQuery) use ($ahora, $fechaInicio) {
                // Averiguar si esto recuperar todos los tickets con este status
                $subQuery->whereIn('estatusTicket', ['Pendiente', 'En progreso', 'Retrasado', 'Completado'])
                    ->orWhereBetween(DB::raw('DATE(mt.fCreacionTicket)'), [$ahora->modify('-7 days')->format('Y-m-d H:i:s'), $fechaInicio]);
            });
        }
        // Ejecutar la consulta y retornar los resultados
        return $query->select(
            'mt.*',
            'a.nombreArea',
            'hl.nombreHL',
            'u.nombreUsuario as nombreUsuarioCreador',
            'u.apPaternoUsuario as apPaternoUsuarioCreador',
            'u.apMaternoUsuario as apMaternoUsuarioCreador',
            'e.nombreEtiqueta',
            'd.nombre_departamento as nombreDepartamentoTicket', // Obtiene nombre desde 'departamentos' relacionado a 'departamentoTicket'
            'dep.nombre_departamento as nombreDepartamentoGeneral', // Obtiene nombre desde 'departamentos' relacionado a 'departamentoGeneral'
            DB::raw("CONCAT(u_asignado.nombreUsuario, ' ', u_asignado.apPaternoUsuario) as nombreAnfitrion")
        )
            ->orderBy('mt.idModuloTicket', 'desc')
            ->get();
    }

    // Método para visualizar un ticket reutilizando la lógica de obtenerTickets
    public function visualizar($idModuloTicket)
    {
        // Obtener el ticket utilizando la misma función
        $ahora =  date('Y-m-d');
        $ticket = $this->obtenerTickets($ahora, null, null, null, $idModuloTicket)->first();

        if (!$ticket) {
            return response()->json(['error' => 'Ticket no encontrado'], 404);
        }

        // Retornar el ticket y su departamento
        return response()->json([
            'ticket' => $ticket,
            'departamento' => $ticket->nombreDepartamentoTicket
        ]);
    }

    public function actualizarEstatus()
    {
        $tickets = ModuloTicket::whereIn('estatusTicket', ['En progreso', 'Pendiente'])->get();
        foreach ($tickets as $ticket) {
            $ahora = new \DateTime();
            $fCreacionTicket = new \DateTime($ticket->fCreacionTicket);
            $tiempoEtiqueta = $ticket->etiqueta->tiempoEtiqueta;
            // Si no es nulo aplicar la logica
            if (($ticket->fecha_programada !== null)) {
                // usamos la fecha programada como base
                $fCreacionTicket = new \DateTime($ticket->fecha_programada);
                // Comparar Solo la Fecha con hora
                if ($ahora->format('Y-m-d H:i:s') < $fCreacionTicket->format('Y-m-d H:i:s')) {
                    continue;
                }
            }
            $interval = $fCreacionTicket->diff($ahora);
            $minutosTranscurridos = ($interval->days * 24 * 60) + ($interval->h * 60) + $interval->i;
            if ($minutosTranscurridos >= $tiempoEtiqueta) {
                $ticket->estatusPrevio = $ticket->estatusTicket;  // Guardar el estatus actual como estatus previo
                $ticket->estatusTicket = 'Retrasado';  // Actualizar el estatus a 'Retrasado'
                $ticket->save();
            }
        }
    }

    public function validarCodigo(Request $request)
    {
        $codigoConfirmacion = (int) $request->input('codigoConfirmacion');
        $codigoUsuario = (int) Auth::user()->codigoUsuario;

        // Validar que el código coincida con el del usuario autenticado
        if ($codigoUsuario === $codigoConfirmacion) {
            return response()->json(['success' => true]);
        }

        // Si el código es incorrecto, retornar un mensaje de error
        return response()->json(['success' => false, 'message' => 'Código de confirmación incorrecto.']);
    }

    // Método para mostrar el formulario de creación de tickets
    public function create()
    {
        $habitaciones = HabitacionLugar::all(); // Usar el modelo HabitacionLugar
        $etiquetas = Etiqueta::all(); // Usar el modelo Etiqueta

        return view('tickets.create', compact('habitaciones', 'etiquetas'));
    }

    public function store(Request $request)
    {
        try {
            // Asegúrate de que la validación incluya todos los campos necesarios
            $validated = $request->validate([
                'nombreHuespedTicket' => 'nullable|string|max:255',
                'llegadaHuespedTicket' => 'nullable|date',
                'salidaHuespedTicket' => 'nullable|date',
                'prioridadTicket' => 'required|string',
                'etiqueta' => 'required|exists:etiqueta,idEtiqueta',
                'idHabitacionHuesped' => 'required|exists:habitacionlugar,idHL',
                'descripcionTicket' => 'nullable|string|max:200',
                'fecha_programada' => 'nullable',
                'hora_programada' => 'nullable',
                'minuto' => 'nullable',
            ]);
            // Obtener la unidad correcta, ya sea la del usuario o la seleccionada por el master
            $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

            if (!$unidadId) {
                return back()->withErrors(['error' => 'No se encontró una unidad válida.']);
            }

            // Crear un nuevo ticket con el folio generado para la unidad seleccionada
            $ticket = new ModuloTicket();
            $ticket->folioTicket = $this->generarFolioTicket($unidadId);  // Usamos la unidad correcta aquí
            $ticket->nombreHuespedTicket = $validated['nombreHuespedTicket'] ?? '';
            $ticket->llegadaHuespedTicket = $validated['llegadaHuespedTicket'];
            $ticket->salidaHuespedTicket = $validated['salidaHuespedTicket'];
            $ticket->prioridadTicket = $validated['prioridadTicket'];
            $ticket->estatusTicket = 'Pendiente';  // Estatus por defecto
            $ticket->fCreacionTicket = now();
            $ticket->etiqueta_idEtiqueta = $validated['etiqueta'];
            $ticket->usuario_idUsuario = Auth::id();
            $ticket->habitacionLugar_idHL = $validated['idHabitacionHuesped'];
            $ticket->descripcionTicket = $request->input('descripcionTicket', '');
            // Marcar Preventivo en automático cuando el usuario activa el programado
            // y define al menos una fecha; si falta hora/minuto, se asigna un valor por defecto.
            if (!empty($validated['fecha_programada'])) {
                $dateProgrammed = new DateTime($validated['fecha_programada']);
                $hora = isset($validated['hora_programada']) && $validated['hora_programada'] !== null
                    ? (int) $validated['hora_programada']
                    : 9; // default 09:00
                $min = isset($validated['minuto']) && $validated['minuto'] !== null
                    ? (int) $validated['minuto']
                    : 0; // default :00
                $dateProgrammed->setTime($hora, $min);
                $ticket->fecha_programada = $dateProgrammed->format('Y-m-d H:i:s');
                $ticket->tipoTicket = 'Preventivo';
            }
            // Guardar el ticket en la base de datos
            $ticket->save();

            // Redirigir con un mensaje de éxito
            return redirect()->route('tickets.index')->with('message', 'Ticket creado correctamente');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Hubo un problema al crear el ticket.']);
        }
    }


    // Método para generar el folio del ticket basado en la unidad
    private function generarFolioTicket($unidadId)
    {
        // Depurar unidadId

        // Obtener el nombre o inicial de la unidad para personalizar el folio
        $unidad = DB::table('unidad')->where('idUnidad', $unidadId)->first();

        // Depurar si la unidad se obtuvo correctamente
        if ($unidad) {
        } else {
            return null; // O manejar el error de alguna forma
        }

        // Prefijo basado en los últimos dos dígitos del año
        $prefix = substr(now()->year, -2);

        // Buscar el último ticket creado en esa unidad
        $lastTicket = ModuloTicket::whereHas('habitacionlugar.area', function ($query) use ($unidadId) {
            $query->where('unidad_idUnidad', $unidadId); // Filtrar por la unidad específica
        })->orderBy('idModuloTicket', 'desc')->first();

        // Si existe un ticket previo, incrementamos el folio
        if ($lastTicket) {

            // Extraer la parte numérica del folio
            $lastFolio = (int) substr($lastTicket->folioTicket, strlen($prefix));

            // Generar el nuevo folio incrementando el último valor
            $newFolio = $prefix . str_pad($lastFolio + 1, 5, '0', STR_PAD_LEFT);

            return $newFolio;
        }

        // Si no hay tickets previos en esa unidad, comenzamos con folio 00001
        return $prefix . '00001';
    }


    public function asignarAnfitrion($idModuloTicket, Request $request)
    {
        $ticket = ModuloTicket::findOrFail($idModuloTicket);
        // Obtener el nombre del departamento de la etiqueta, accediendo a través de la relación `departamento`
        $departamentoEtiqueta = $ticket->etiqueta->departamentoTicket->departamento->nombre_departamento ?? 'Departamento no disponible';

        // Reutilizamos las funciones para definir prioridad y estatus CSS
        $clasePrioridad = $this->getClasePrioridad($ticket->prioridadTicket);
        $colorEstatus = $this->getColorEstatus($ticket->estatusTicket);
        $moduleRedirect = $request->input('origin', '');
        return view('tickets.asignarAnfitrion', compact('ticket', 'clasePrioridad', 'colorEstatus', 'departamentoEtiqueta', 'moduleRedirect'));
    }


    // Método para asignar anfitrión a un ticket
    public function asignarAnfitrionStore(Request $request)
    {

        $validated = $request->validate([
            'anfitrionTicket' => 'required|string',
            'idModuloTicket' => 'required|exists:moduloticket,idModuloTicket',
        ]);
        $origin = $request->input('moduleRedirect', 'tickets');
        // Crear diccionario de redirecciones
        $dictionary = [
            'mantenimiento' => 'mantenimiento.index',
            'tickets' => 'tickets.index',
            'tecnologia' => 'tecnologia.index',
        ];
        // Redirigir a la ruta correspondiente
        $moduleRedirect = $dictionary[$origin];

        $ticket = ModuloTicket::findOrFail($validated['idModuloTicket']);

        // Cambiamos el estatus y asignamos el anfitrión
        $ticket->estatusTicket = 'En progreso';
            $fTicketEnProgreso = Carbon::now();
             $ticket->fTicketEnProgreso = $fTicketEnProgreso;
        $ticket->usuarioAsignadoTicket = $validated['anfitrionTicket'];
        $ticket->save();

        return redirect()->route($moduleRedirect)->with('message', 'Anfitrión asignado correctamente.');
    }

    // Mostrar la vista de completar un ticket
    public function completarTicket($idModuloTicket, Request $request)
    {
        $ticket = ModuloTicket::findOrFail($idModuloTicket);

        // Obtener el nombre del departamento de la etiqueta, accediendo a través de la relación `departamento`
        $departamentoEtiqueta = $ticket->etiqueta->departamentoTicket->departamento->nombre_departamento ?? 'Departamento no disponible';
        $moduleRedirect = $request->input('origin', '');
        // Usamos las funciones reutilizables
        $clasePrioridad = $this->getClasePrioridad($ticket->prioridadTicket);
        $colorEstatus = $this->getColorEstatus($ticket->estatusTicket);

        return view('tickets.completar', compact('ticket', 'clasePrioridad', 'colorEstatus', 'departamentoEtiqueta', 'moduleRedirect'));
    }

    // Completar el ticket
    public function completarTicketStore(Request $request)
{
    $request->validate([
        'idModuloTicket' => 'required|exists:moduloticket,idModuloTicket',
        'comentarioFinalTicket' => 'nullable|string|max:200',
    ]);

    $ticket = ModuloTicket::findOrFail($request->idModuloTicket);
    $origin = $request->input('moduleRedirect', 'tickets');

    $dictionary = [
        'mantenimiento' => 'mantenimiento.index',
        'tickets' => 'tickets.index',
        'tecnologia' => 'tecnologia.index',
    ];
    $moduleRedirect = $dictionary[$origin] ?? 'tickets.index';

   $fTicketCompletado = Carbon::now(); 

/* PRUEBA */
/*  2. Fecha de completado 
$fTicketCompletado = Carbon::createFromFormat('Y-m-d H:i:s', '2025-06-22 16:00:18'); */


  // Punto de inicio: fecha_programada o fCreacionTicket
  $fechaInicio = $ticket->fecha_programada
        ? Carbon::parse($ticket->fecha_programada)
        : Carbon::parse($ticket->fCreacionTicket); 

    // Diferencia en segundos
    $segundos = max(0, $fechaInicio->diffInSeconds($fTicketCompletado));

    // Calcular horas, minutos y segundos **totales**
    $horasTotales   = intdiv($segundos, 3600);            // 3600 s = 1 h
    $minutos        = intdiv($segundos % 3600, 60);       // resto / 60
    $segundosResto  =        $segundos % 60;              // resto de segundos

    // Formatear como HH:MM:SS (HH puede ser > 24)
    $tiempoProduccion = sprintf('%d:%02d:%02d',
        $horasTotales, $minutos, $segundosResto);         // ej. 94:24:24

    // Guardar cambios
    $ticket->fill([
        'estatusTicket'          => 'Completado',
        'fTicketCompletado'      => $fTicketCompletado,
        'tiempoProduccionTicket' => $tiempoProduccion,
        'comentarioFinalTicket'  => $request->comentarioFinalTicket,
    ])->save();


    return redirect()->route($moduleRedirect)->with('message', 'Ticket completado correctamente.');
}

    // Mostrar la vista para cerrar un ticket
    public function cerrarTicket($idModuloTicket, Request $request)
    {
        // Buscar el ticket por ID
        $ticket = ModuloTicket::findOrFail($idModuloTicket);
        $moduleRedirect = $request->input('origin', '');
        // Obtener el nombre del departamento de la etiqueta, accediendo a través de la relación `departamento`
        $departamentoEtiqueta = $ticket->etiqueta->departamentoTicket->departamento->nombre_departamento ?? 'Departamento no disponible';

        // Obtener la clase CSS de prioridad y el color del estatus
        $clasePrioridad = $this->getClasePrioridad($ticket->prioridadTicket);
        $colorEstatus = $this->getColorEstatus($ticket->estatusTicket);

        // Retornar la vista de cerrar ticket con los datos del ticket
        return view('tickets.cerrar', compact('ticket', 'clasePrioridad', 'colorEstatus', 'departamentoEtiqueta', 'moduleRedirect'));
    }

    // Almacenar el cierre del ticket en la base de datos
    public function cerrarTicketStore(Request $request)
    {

        // Validación de los campos
        $request->validate([
            'idModuloTicket' => 'required|exists:moduloticket,idModuloTicket',
            'comentarioCierreTicket' => 'nullable|string|max:200',
        ]);
       
        $origin = $request->input('moduleRedirect', 'tickets');
        // Crear diccionario de redirecciones
        $dictionary = [
            'mantenimiento' => 'mantenimiento.index',
            'tickets' => 'tickets.index',
            'tecnologia' => 'tecnologia.index',
        ];

        // Verifica si la clave existe en el diccionario
        if (!array_key_exists($origin, $dictionary)) {
            $origin = 'tickets'; // Valor por defecto si la clave no existe
        }

        $moduleRedirect = $dictionary[$origin];
        // Obtener el ticket
        $ticket = ModuloTicket::findOrFail($request->idModuloTicket);

        // Actualizar el estado del ticket a 'Cerrado'
        $ticket->estatusTicket = 'Cerrado';
            $fTicketCerrado = Carbon::now();
             $ticket->fTicketCerrado = $fTicketCerrado;

        // Guardar el comentarioFinalTicket si está presente
        if ($request->filled('comentarioCierreTicket')) {
            $ticket->comentarioCierreTicket = $request->comentarioCierreTicket;
        }

        $ticket->save();
        // Redirigir al listado de tickets con un mensaje de éxito
        return redirect()->route($moduleRedirect)->with('message', 'Ticket cerrado correctamente.');
    }


    public function consultarEstadisticas(Request $request)
    {
        $nombreUnidad = session('nombreUnidad', ''); // La unidad seleccionada
        $role = session('rol', ''); // El rol del usuario
        $fechaInicio = $request->input('fechaInicio', date('Y-m-01')); // Inicio del mes en curso
        $fechaFin = $request->input('fechaFin', date('Y-m-t')); // Fin del mes en curso
        $lugarID = $request->input('habitacionHuesped', 0);
        $etiquetaID = $request->input('etiquetaTicket', 0);
        $departamentoNombre = $request->input('departamentoTicket');
        $fechaInicioParseada = Carbon::parse($fechaInicio)->startOfDay();
        $fechaFinParseada = Carbon::parse($fechaFin)->endOfDay();
        // Validar que la unidad esté en la sesión
        if (empty($nombreUnidad)) {
            return redirect()->route('login')->withErrors('No se ha encontrado una unidad válida en la sesión.');
        }
        // Obtener las habitaciones, etiquetas y departamentos
        $habitaciones = HabitacionLugar::with('area')->get();
        $etiquetas = Etiqueta::all();
        $departamentos = DepartamentoTicket::with('departamento')->get();

        $tickets = ModuloTicket::with(['habitacionlugar', 'etiqueta.departamentoTicket.departamento'])
            ->where(function ($query) use ($fechaInicioParseada, $fechaFinParseada) {
                // Rango de fechas para fecha_programada o fCreacionTicket
                $query->whereBetween('fecha_programada', [$fechaInicioParseada, $fechaFinParseada])
                    ->orWhereBetween('fCreacionTicket', [$fechaInicioParseada, $fechaFinParseada]);
            })
            ->where('estatusTicket', 'Cerrado')
            ->whereHas('etiqueta.departamentoTicket.departamento', function ($query) use ($role) {
                if($role !== 'Master' && $role !== 'Administrador') {
                    $query->where('nombre_departamento', '!=', 'Mantenimiento')->where('nombre_departamento', '!=', 'Tecnología');
                }
                // $query->where('nombre_departamento', '!=', 'Mantenimiento')->where('nombre_departamento', '!=', 'Tecnología');
            })
            ->whereHas('habitacionlugar.area.unidad', function ($query) use ($nombreUnidad) {
                $query->where('nombreUnidad', $nombreUnidad);
            })
            ->when($lugarID, fn($query) => $query->where('habitacionLugar_idHL', $lugarID))
            ->when($etiquetaID, fn($query) => $query->where('etiqueta_idEtiqueta', $etiquetaID))
            ->when(!empty($departamentoNombre), function ($query) use ($departamentoNombre) {
                $query->whereHas('etiqueta.departamentoTicket.departamento', fn($q) => $q->where('nombre_departamento', $departamentoNombre));
            })
            ->orderByDesc('idModuloTicket')
            ->distinct() // Distinct aplicado correctamente
            ->get();
        // Definir las variables de filtro para evitar el error de variable indefinida en la vista
        $habitacionHuesped = $lugarID;
        $etiquetaTicket = $etiquetaID;
        $departamentoTicket = $departamentoNombre;
        
        // Verificar si no hay resultados
        if ($tickets->isEmpty()) {
            return view('tickets.estadisticas', [
                'tickets' => [],
                'estadisticas' => [],
                'mensaje' => 'No se han encontrado resultados.',
                'fechaInicio' => $fechaInicio,
                'fechaFin' => $fechaFin,
                'habitacionHuesped' => $habitacionHuesped,
                'etiquetaTicket' => $etiquetaTicket,
                'departamentoTicket' => $departamentoTicket,
                'habitaciones' => $habitaciones,
                'etiquetas' => $etiquetas,
                'departamentos' => $departamentos,
            ]);
        }
        // Calcular estadísticas
        $estadisticas = $this->calcularEstadisticas($tickets);
        return view('tickets.estadisticas', compact(
            'tickets',
            'estadisticas',
            'fechaInicio',
            'fechaFin',
            'habitacionHuesped',
            'etiquetaTicket',
            'departamentoTicket',
            'habitaciones',
            'etiquetas',
            'departamentos',
        ));
    }

    public function ticketsEstadisticas(Request $request)
    {
        $nombreUnidad = session('nombreUnidad', ''); // La unidad seleccionada
        $fechaInicio = $request->input('fechaInicio', date('Y-m-01')); // Inicio del mes en curso
        $fechaFin = $request->input('fechaFin', date('Y-m-t')); // Fin del mes en curso
        $lugarID = $request->input('habitacionHuesped', 0);
        $etiquetaID = $request->input('etiquetaTicket', 0);
        $departamentoID = $request->input('departamentoTicket', 0);
        $fechaInicioParseada = Carbon::parse($fechaInicio)->startOfDay();
        $fechaFinParseada = Carbon::parse($fechaFin)->endOfDay();
        // Validar que la unidad esté en la sesión
        if (empty($nombreUnidad)) {
            return redirect()->route('login')->withErrors('No se ha encontrado una unidad válida en la sesión.');
        }

        // Consulta filtrada para los tickets
        $tickets = ModuloTicket::with(['habitacionlugar', 'etiqueta.departamentoTicket.departamento'])
            ->where(function ($query) use ($fechaInicioParseada, $fechaFinParseada) {
                // Rango de fechas para fecha_programada o fCreacionTicket
                $query->whereBetween('fCreacionTicket', [$fechaInicioParseada, $fechaFinParseada]);
            })
            ->where('estatusTicket', 'Cerrado')
            ->whereHas('etiqueta.departamentoTicket.departamento', function ($query) {
                $query->where('nombre_departamento', '!=', 'Mantenimiento')->where('nombre_departamento', '!=', 'Tecnología');
            })
            ->whereHas('habitacionlugar.area.unidad', function ($query) use ($nombreUnidad) {
                $query->where('nombreUnidad', $nombreUnidad);
            })
            ->when($lugarID, fn($query) => $query->where('habitacionLugar_idHL', $lugarID))
            ->when($etiquetaID, fn($query) => $query->where('etiqueta_idEtiqueta', $etiquetaID))
            ->when($departamentoID, function ($query) use ($departamentoID) {
                $query->whereHas('etiqueta.departamentoTicket', fn($q) => $q->where('idDepartamentoTicket', $departamentoID));
            })
            ->orderByDesc('idModuloTicket')
            ->distinct() // Distinct aplicado correctamente
            ->get();

        return response()->json($tickets);
        // return $tickets;
    }

    public function calcularEstadisticas($tickets)
    {
        $totalTiempoProductivo = 0;
        $totalTiempoEstimado = 0;
        $numeroDeRegistros = count($tickets);
        foreach ($tickets as $ticket) {
            $tiempoProductivoParts = explode(':', $ticket->tiempoProduccionTicket);
            // Asegúrate de que las partes del tiempo son números antes de multiplicar
            $horas = isset($tiempoProductivoParts[0]) ? (int)$tiempoProductivoParts[0] : 0;
            $minutos = isset($tiempoProductivoParts[1]) ? (int)$tiempoProductivoParts[1] : 0;
            $segundos = isset($tiempoProductivoParts[2]) ? (int)$tiempoProductivoParts[2] : 0;

            $totalTiempoProductivo += $horas * 3600 + $minutos * 60 + $segundos;
           
            $totalTiempoEstimado += $ticket->etiqueta->tiempoEtiqueta * 60;
        }
         //    Tiempos totales convertidos en horas y minutos
        $totalHoursMinsProductivo =$this->convertToHoursMins($totalTiempoProductivo, '%02d:%02d:%02d');
        $totalHoursMinsEstimado = $this->convertToHoursMins($totalTiempoEstimado, '%02d:%02d:%02d');
        // Calcular promedios
        $promedioTiempoProductivo = $numeroDeRegistros > 0 ? $totalTiempoProductivo / $numeroDeRegistros : 0;
        $promedioTiempoEstimado = $numeroDeRegistros > 0 ? $totalTiempoEstimado / $numeroDeRegistros : 0;

        // convertir promedios a horas, minutos y segundos
        $promedioHoursMinsProductivo = $this->convertToHoursMins($promedioTiempoProductivo, '%02d:%02d:%02d');
        $promedioHoursMinsEstimado = $this->convertToHoursMins($promedioTiempoEstimado, '%02d:%02d:%02d');

        // Nueva fórmula para el porcentaje de cumplimiento
        $porcentajeCumplimiento = $promedioTiempoProductivo > 0
            ? ($promedioTiempoEstimado / $promedioTiempoProductivo) * 100
            : 0;
            
        return [
            'totalRegistros' => $numeroDeRegistros,
            'totalTiempoActivo' => $totalHoursMinsProductivo,
            'promedioTiempoProductivo' => $promedioHoursMinsProductivo,
            'promedioTiempoEstimado' => $promedioHoursMinsEstimado,
            'porcentajeCumplimiento' => $porcentajeCumplimiento,
        ];
    }

    // Método para exportar estadísticas de tickets a Excel
    public function exportExcel(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $role = session('rol'); // Obtener el rol del usuario
        if (!$unidadId) {
            return redirect()->route('login')->withErrors('No se ha encontrado una unidad válida.');
        }

        // Fechas de inicio y fin aplicadas por el usuario
        $fechaInicio = $request->input('fechaInicio', date('Y-m-01'));
        $fechaFin = $request->input('fechaFin', date('Y-m-t'));
        $fechaInicioParseada = Carbon::parse($fechaInicio)->startOfDay();
        $fechaFinParseada = Carbon::parse($fechaFin)->endOfDay();
        // Filtros adicionales
        $lugarID = $request->input('habitacionHuesped', 0);
        $etiquetaID = $request->input('etiquetaTicket', 0);
        // se modifico para obtener el nombre del departamento de la etiqueta en lugar del ID
        $nombreDepartamento = $request->input('departamentoTicket'); // Ahora puede ser null

        // Obtener los tickets filtrados por unidad, fechas, lugar, etiqueta y departamento
        $tickets = ModuloTicket::with(['habitacionlugar', 'etiqueta.departamentoTicket.departamento'])
            ->where(function ($query) use ($fechaInicioParseada, $fechaFinParseada) {
                // Rango de fechas para fecha_programada o fCreacionTicket
                $query->whereBetween('fecha_programada', [$fechaInicioParseada, $fechaFinParseada])
                    ->orWhereBetween('fCreacionTicket', [$fechaInicioParseada, $fechaFinParseada]);
            })
            ->where('estatusTicket', 'Cerrado')
            ->whereHas('habitacionlugar.area.unidad', function ($query) use ($unidadId) {
                $query->where('idUnidad', $unidadId);
            })
            ->when($lugarID, fn($query) => $query->where('habitacionLugar_idHL', $lugarID))
            ->when($etiquetaID, fn($query) => $query->where('etiqueta_idEtiqueta', $etiquetaID))
            ->when(!empty($nombreDepartamento), function ($query) use ($nombreDepartamento) {
                // Si el nombre del departamento está presente, aplicamos un filtro específico
                $query->whereHas('etiqueta.departamentoTicket.departamento', fn($q) => 
                    $q->where('nombre_departamento', 'like', "%$nombreDepartamento%")
                );
            }, function ($query) use ($role) {
                if($role !== "Master" && $role !== "Administrador"){
                    // Si NO hay un nombre de departamento, aplicamos la condición por defecto
                    $query->whereHas('etiqueta.departamentoTicket.departamento', fn($q)  => 
                        $q->whereNotIn('nombre_departamento', ["Mantenimiento", "Tecnología"])
                    );
                }
            })
            ->orderByDesc('idModuloTicket')
            ->distinct() // Distinct aplicado correctamente
            ->get();

              // Calcular estadísticas
        $calculatedStatistics = $this->calcularEstadisticas($tickets);
        // // Calcular estadísticas generales
       
        // Crear el archivo Excel
        $spreadsheet = new Spreadsheet();
        $sheet = $spreadsheet->getActiveSheet();

        // Información general
        $sheet->setCellValue('A1', 'Unidad:');
        $sheet->setCellValue('B1', session('nombreUnidad'));
        $sheet->setCellValue('A2', 'Fecha Inicio:');
        $sheet->setCellValue('B2', $fechaInicio);
        $sheet->setCellValue('A3', 'Fecha Fin:');
        $sheet->setCellValue('B3', $fechaFin);
        $sheet->setCellValue('A4', 'Total de Tickets:');
        $sheet->setCellValue('B4', $calculatedStatistics['totalRegistros']);
        $sheet->setCellValue('A5', 'Tiempo Productivo Total:');
        $sheet->setCellValue('B5', $calculatedStatistics['totalTiempoActivo']);
        $sheet->setCellValue('A6', 'Promedio de Tiempo Productivo:');
        $sheet->setCellValue('B6', $calculatedStatistics['promedioTiempoProductivo']);
        $sheet->setCellValue('A7', 'Promedio de Tiempo Esperado:');
        $sheet->setCellValue('B7', $calculatedStatistics['promedioTiempoEstimado']);
        $sheet->setCellValue('A8', 'Porcentaje de Cumplimiento:');
        $sheet->setCellValue('B8', $calculatedStatistics['porcentajeCumplimiento'] . '%');

        // Encabezados de la tabla de resultados
        $sheet->setCellValue('A10', 'Folio');
        $sheet->setCellValue('B10', 'Habitación');
        $sheet->setCellValue('C10', 'Etiqueta');
        $sheet->setCellValue('D10', 'Departamento');
        $sheet->setCellValue('E10', 'Fecha de Alta');
        $sheet->setCellValue('F10', 'Hora de Alta');
        $sheet->setCellValue('G10', 'Fecha programada');
        $sheet->setCellValue('H10', 'Hora programada');
        $sheet->setCellValue('I10', 'Fecha de Cierre');
        $sheet->setCellValue('J10', 'Hora de Cierre');
        $sheet->setCellValue('K10', 'Tiempo Productivo');
        $sheet->setCellValue('L10', 'Tiempo Esperado');

        // Rellenar los datos de los tickets filtrados
        foreach ($tickets as $index => $ticket) {
            $fechaObjeto = new DateTime($ticket->fecha_programada);
            $row = $index + 11; // La fila comienza en la 11
            $sheet->setCellValue('A' . $row, $ticket->folioTicket);
            $sheet->setCellValue('B' . $row, $ticket->habitacionlugar->nombreHL);
            $sheet->setCellValue('C' . $row, $ticket->etiqueta->nombreEtiqueta);
            $sheet->setCellValue('D' . $row, $ticket->etiqueta->departamentoTicket->departamento->nombre_departamento);
            $sheet->setCellValue('E' . $row, $ticket->fCreacionTicket->format('Y-m-d'));
            $sheet->setCellValue('F' . $row, $ticket->fCreacionTicket->format('H:i:s'));
            $sheet->setCellValue('G' . $row, $ticket->fecha_programada ? $fechaObjeto->format('Y-m-d') : null);
            $sheet->setCellValue('H' . $row, $ticket->fecha_programada ? $fechaObjeto->format('H:i:s') : null);
            $sheet->setCellValue('I' . $row, $ticket->fTicketCompletado ? $ticket->fTicketCompletado->format('Y-m-d') : '');
            $sheet->setCellValue('J' . $row, $ticket->fTicketCompletado ? $ticket->fTicketCompletado->format('H:i:s') : '');
            $sheet->setCellValue('K' . $row, $ticket->tiempoProduccionTicket);
            $sheet->setCellValue('L' . $row, gmdate('H:i:s', $ticket->etiqueta->tiempoEtiqueta * 60));
        }

        // Asignar nombre personalizado al archivo Excel
        $fileName = 'Reporte_Tickets_' . substr(session('nombreUnidad'), 0, 3) . '_' . now()->format('Ymd_His') . '.xlsx';

        // Guardar el archivo y devolverlo como descarga
        $writer = new Xlsx($spreadsheet);
        $writer->save($fileName);
        ob_clean(); // Limpiar buffer existente
        return response()->download($fileName)->deleteFileAfterSend(true);
    }




    // Funciones reutilizables para obtener clases CSS
    public function getClasePrioridad($prioridad)
    {
        switch ($prioridad) {
            case 'Baja':
                return 'prioridad-baja';
            case 'Media':
                return 'prioridad-media';
            case 'Alta':
                return 'prioridad-alta';
            default:
                return 'prioridad-desconocida';
        }
    }

    private function getColorEstatus($estatus)
    {
        switch ($estatus) {
            case 'Pendiente':
                return 'pendiente';
            case 'En progreso':
                return 'enProgreso';
            case 'Completado':
                return 'completado';
            case 'Retrasado':
                return 'retrasado';
            case 'Cerrado':
                return 'cerrado';
            default:
                return 'desconocido';
        }
    }
}
