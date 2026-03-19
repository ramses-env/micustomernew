<?php

namespace App\Http\Controllers;

use App\Models\ModuloMantenimiento;
use App\Models\HabitacionLugar;
use App\Models\Etiqueta;
use App\Models\DepartamentoTicket;
use App\Models\seguimientomantenimiento;
use App\Models\EstatusTiempoMantenimiento;
use App\Models\Usuario;
use App\Traits\DateTimeConvert;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;

use DateTime;

class MantenimientoController extends Controller
{
    use DateTimeConvert;
    // Mostrar la vista de Mantenimiento
    public function index(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $idUser = Auth::id();
        $usuario = Usuario::find($idUser);
        $usuarioDepartamento = $usuario->departamento->nombre_departamento;
        $moduleRedirect = $request->input('origin', 'mantenimientoExterno');
        if (!$unidadId) {
            return redirect()->route('login')->withErrors('No se ha encontrado una unidad válida en la sesión.');
        }

        $this->actualizarEstatus(); // Actualizar el estatus de los tickets de mantenimiento

        // Fechas de inicio y fin (si no se proporcionan, se utiliza el día actual)
        $fechaInicio = $request->input('fechaInicio', date('Y-m-d'));
        $fechaFin = $request->input('fechaFin', date('Y-m-d'));

        // Obtener el término de búsqueda general
        $searchTerm = $request->input('searchTerm');

        // Obtener los tickets de mantenimiento filtrados usando la función modular
        $mantenimientos = $this->obtenerTicketsMantenimiento($fechaInicio, $fechaFin, $unidadId, $searchTerm);
        
        $mantenimientos = \App\Helpers\TicketFilter::filterByProgrammedWindow($mantenimientos);
        $collection = collect($mantenimientos);

        // Añadir la clase de prioridad a cada ticket
        $mantenimientos = $collection->map(function ($mantenimiento) {
            $mantenimiento->clasePrioridad = $this->getClasePrioridad($mantenimiento->prioridadMantenimiento);
            return $mantenimiento;
        });
        // Inicialización de contadores por estado de los tickets de mantenimiento
        $statusCounts = $this->statesCounter($mantenimientos);
        // Retornar la vista con los tickets de mantenimiento filtrados y los contadores de estado
        return view('mantenimiento.index', compact('mantenimientos', 'statusCounts', 'fechaInicio', 'fechaFin', 'searchTerm', 'idUser', 'usuarioDepartamento', 'moduleRedirect'));
    }
    // Método para ajustar el tiempo de entrada y salida a la jornada laboral
    private function ajustarTiempo($dateTime)
    {
        $hora = (int) $dateTime->format('H');

        if ($hora < 9) {
            $dateTime->setTime(9, 0, 0);
        } elseif ($hora >= 18) {
            $dateTime->setTime(17, 59, 59);
        }

        return $dateTime;
    }

    // Método para calcular horas laborales efectivas
    private function calcularHorasLaborales($inicio, $fin)
    {

        $inicio = $this->ajustarTiempo($inicio);
        $fin = $this->ajustarTiempo($fin);

        $segundosTotales = 0;
        $horasTotales = 0;
        $actual = clone $inicio;

        while ($actual <= $fin) {
            $finDia = (clone $actual)->copy()->setTime(17, 59, 59);
            $almuerzoInicio = (clone $actual)->copy()->setTime(13, 0, 0);
            $almuerzoFin = (clone $actual)->copy()->setTime(13, 59, 59);


            if ($actual->format('Y-m-d') === $fin->format('Y-m-d')) {
                $finDia = $fin;
            }

            if ($actual < $almuerzoInicio && $finDia > $almuerzoFin) {
                $segundosTotales += ($almuerzoInicio->getTimestamp() - $actual->getTimestamp());
                $segundosTotales += ($finDia->getTimestamp() - $almuerzoFin->getTimestamp());
            } else {
                $segundosTotales += ($finDia->getTimestamp() - $actual->getTimestamp());
            }

            $actual->modify('+1 day')->setTime(9, 0, 0);
        }

        if ($segundosTotales == 0) {
            $segundosTotales = 60;
        }

        $horasTotales  = $this->convertToHoursMins($segundosTotales, '%02d:%02d:%02d');

        return $horasTotales;
    }

    // Método para actualizar el estatus de los tickets y cambiarlos a "Retrasado" si no cumplen con la fecha de compromiso
    public function actualizarEstatus()
    {
        $mantenimientos = ModuloMantenimiento::whereIn('estatusMantenimiento', ['En progreso', 'Pendiente'])->get();

        foreach ($mantenimientos as $mantenimiento) {
            if ($mantenimiento->fCompromisoMantenimiento && now()->greaterThan($mantenimiento->fCompromisoMantenimiento)) {
                $mantenimiento->estatusMantenimiento = 'Retrasado';
                $mantenimiento->save();
            }
        }
    }

    // Método para obtener los tickets de mantenimiento filtrados por unidad
    private function obtenerTicketsMantenimiento($fechaInicio = null, $fechaFin = null, $unidadId = null, $searchTerm = null, $idModuloMantenimiento = null)
    {
        $query = DB::table('modulomantenimiento as mm')
            ->join('etiqueta as e', 'mm.etiqueta_idEtiqueta', '=', 'e.idEtiqueta')
            ->join('habitacionlugar as hl', 'mm.habitacionLugar_idHL', '=', 'hl.idHL')
            ->join('areas as a', 'hl.areas_idAreas', '=', 'a.idAreas')
            ->join('unidad as un', 'a.unidad_idUnidad', '=', 'un.idUnidad')
            ->join('usuario as u', 'mm.usuario_idUsuario', '=', 'u.idUsuario')
            ->leftJoin('usuario as u_asignado', 'mm.usuarioAsignadoMantenimiento', '=', 'u_asignado.idUsuario');

        // Filtrar por unidad seleccionada
        if ($unidadId) {
            $query->where('un.idUnidad', '=', $unidadId);
        }

        // Filtrar por fechas
        if ($fechaInicio && $fechaFin) {
            $query->whereBetween(DB::raw('DATE(mm.fCreacionMantenimiento)'), [$fechaInicio, $fechaFin]);
        }

        // Filtrar por término de búsqueda si se proporciona
        if (!empty($searchTerm)) {
            $query->where(function ($query) use ($searchTerm) {
                $query->where('mm.folioMantenimiento', 'like', '%' . $searchTerm . '%')
                    ->orWhere('mm.prioridadMantenimiento', 'like', '%' . $searchTerm . '%')
                    ->orWhere('mm.estatusMantenimiento', 'like', '%' . $searchTerm . '%')
                    ->orWhere('u.nombreUsuario', 'like', '%' . $searchTerm . '%')
                    ->orWhere('e.nombreEtiqueta', 'like', '%' . $searchTerm . '%')
                    ->orWhere(DB::raw("CONCAT(a.nombreArea, ' - ', hl.nombreHL)"), 'like', '%' . $searchTerm . '%')
                    ->orWhere(DB::raw("CONCAT(u_asignado.nombreUsuario, ' ', u_asignado.apPaternoUsuario)"), 'like', '%' . $searchTerm . '%');
            });
        }

        // Filtrar por ID de ticket si es proporcionado
        if ($idModuloMantenimiento) {
            $query->where('mm.idModuloMantenimiento', '=', $idModuloMantenimiento);
        }

        // Ejecutar la consulta y retornar los resultados
        return $query->select(
            'mm.*',
            'a.nombreArea as areaNombre',
            'hl.nombreHL as habitacionLugarNombre',
            'u.nombreUsuario as usuarioNombre',
            'u.apPaternoUsuario as usuarioApellidoPaterno',
            'u.apMaternoUsuario as usuarioApellidoMaterno',
            'e.nombreEtiqueta as etiquetaNombre',
            DB::raw("CONCAT(u_asignado.nombreUsuario, ' ', u_asignado.apPaternoUsuario) as nombreAnfitrion")
        )
            ->orderBy('mm.idModuloMantenimiento', 'desc')
            ->get();
    }

    // Método para visualizar un ticket de mantenimiento
    // Método para visualizar un ticket de mantenimiento
    public function visualizarTicketMantenimiento($idModuloMantenimiento)
    {
        // Obtener el ticket de mantenimiento utilizando la función modular
        $mantenimiento = $this->obtenerTicketsMantenimiento(null, null, null, null, $idModuloMantenimiento)->first();

        if (!$mantenimiento) {
            return response()->json(['error' => 'Ticket de Mantenimiento no encontrado'], 404);
        }

        // Obtener los comentarios de seguimiento del mantenimiento
        $comentariosSeguimiento = SeguimientoMantenimiento::where('idModuloMantenimiento', $idModuloMantenimiento)->get();

        // Retornar el ticket de mantenimiento, los comentarios de seguimiento y el departamento asociado
        return response()->json([
            'mantenimiento' => $mantenimiento,
            'comentariosSeguimiento' => $comentariosSeguimiento,  // Agregamos los comentarios
        ]);
    }


    public function downloadEvidencia(Request $request, $idmoduloMantenimiento, $filename)
    {
        // try {
        //     $filePath = storage_path('app/evidencias/' . $filename);

        //     if (!File::exists($filePath)) {
        //         return response()->json(['error' => 'Archivo de evidencia no encontrado'], 404);
        //     }

        //     return response()->download($filePath, $filename, [
        //         'Content-Type' => File::mimeType($filePath)
        //     ]);
        // } catch (\Throwable $th) {
        //     return response()->json(['error' => $th->getMessage()], 500);
        // }
        try {
            $filePath = storage_path('app/evidencias/' . $filename);

            if (!File::exists($filePath)) {
                return response()->json(['error' => 'Archivo de evidencia no encontrado'], 404);
            }

            // Convertir imagen a base64
            $base64 = base64_encode(File::get($filePath));
            $mimeType = File::mimeType($filePath);

            return response()->json([
                'base64' => $base64,
                'mimeType' => $mimeType,
                'filename' => $filename
            ]);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }


    // Función para contar los estados de los tickets o registros
    public function statesCounter($tickets)
    {
        $statusCounts = [
            'total' => $tickets->count(),
            'Pendiente' => 0,
            'En progreso' => 0,
            'Completado' => 0,
            'Retrasado' => 0,
            'Cerrado' => 0,
        ];

        foreach ($tickets as $ticket) {
            if (isset($statusCounts[$ticket->estatusMantenimiento])) {
                $statusCounts[$ticket->estatusMantenimiento]++;
            }
        }

        return $statusCounts;
    }

    public function create(Request $request)
    {
        $idUser = Auth::id();
        $usuario = Usuario::find($idUser);
        $usuarioDepartamento = $usuario->departamento->nombre_departamento;
        $optionSelected = $request->input('origin', 'mantenimientoExterno');
        $habitaciones = HabitacionLugar::all();
        return view('mantenimiento.create', compact('habitaciones', 'optionSelected', 'usuarioDepartamento'));
    }

    public function store(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster    
        // Validación
        $request->validate([
            'habitacionLugar' => 'required|exists:habitacionlugar,idHL',
            'etiquetaMantenimiento' => 'required|exists:etiqueta,idEtiqueta',
            'prioridadMantenimiento' => 'required|string',
            'evidenciaMantenimiento' => 'nullable|mimes:jpeg,png,pdf|max:2048',
            'comentarioMantenimiento' => 'nullable|string|max:200',
            // Campos de preventivo (opcionales, visibles al abrir el switch)
            'fecha_programada' => 'nullable|date',
            'hora_programada' => 'nullable|integer|min:0|max:23',
            'minuto' => 'nullable|integer|min:0|max:59',
            'tipoActividad' => 'nullable|string|max:100',
            'clasificacion' => 'nullable|in:Interno,Externo',
            'costoMXN' => 'nullable|numeric|min:0',
        ]);

        // Generar el folio del ticket
        $folioTicket = $this->generarFolioMantenimiento($unidadId);

        // Subir la evidencia si existe
        $evidenciaNombre = null;
        if ($request->hasFile('evidenciaMantenimiento')) {
            // Asegurarse de que la carpeta de evidencias existe
            if (!Storage::exists('evidencias')) {
                Storage::makeDirectory('evidencias');
            }

            // Obtener el nombre de la unidad para personalizar el nombre del archivo
            $unidad = DB::table('unidad')
                ->where('idUnidad', $unidadId)
                ->first();
            $unidadInicial = substr($unidad->nombreUnidad, 0, 3); // Tomar las tres primeras letras del nombre de la unidad

            // Generar el nombre del archivo personalizado
            $extension = $request->file('evidenciaMantenimiento')->getClientOriginalExtension();
            $evidenciaNombre = 'Mantenimiento_evidencias_' . $unidadInicial . '_' . $folioTicket . '.' . $extension;

            // Guardar el archivo con el nombre personalizado en la carpeta 'evidencias' REDIMENSIONADO
            // $request->file('evidenciaMantenimiento')->storeAs('evidencias', $evidenciaNombre);

            $manager = new \Intervention\Image\ImageManager(new \Intervention\Image\Drivers\Gd\Driver());
            $image = $manager->read($request->file('evidenciaMantenimiento'));
            $image->scale(width: 1024); // Redimensionar a max 1024px de ancho
            $encoded = $image->toJpeg(80); // Convertir a JPG con 80% de calidad

            Storage::put('evidencias/' . $evidenciaNombre, $encoded);

            Log::info('Evidencia subida y optimizada correctamente en la ruta:', ['nombre' => $evidenciaNombre]);
        } else {
            Log::warning('No se encontró el archivo evidenciaMantenimiento en el request');
        }

        // Crear un nuevo ticket de mantenimiento
        $ticket = new ModuloMantenimiento();
        $ticket->folioMantenimiento = $folioTicket;
        $ticket->estatusMantenimiento = 'Pendiente';
        $ticket->prioridadMantenimiento = $request->input('prioridadMantenimiento');
        $ticket->fCreacionMantenimiento = now();
        $ticket->evidenciaMantenimiento = $evidenciaNombre; // Guardar solo el nombre del archivo en la base de datos
        $ticket->etiqueta_idEtiqueta = $request->input('etiquetaMantenimiento');
        $ticket->usuario_idUsuario = Auth::id();
        $ticket->habitacionLugar_idHL = $request->input('habitacionLugar');
        $ticket->comentarioMantenimiento = $request->input('comentarioMantenimiento', '');
        // Por defecto Correctivo; si el usuario abrió la sección Preventivo y llenó datos, cambiar a Preventivo
        $ticket->tipo = 'Correctivo';
        // Guardar campos de la sección de preventivo si están presentes
        $fechaProgramada = $request->input('fecha_programada');
        $horaProgramada = $request->input('hora_programada');
        $minProgramado = $request->input('minuto');
        // Tipo de actividad / clasificación / costo (opcionales)
        if ($request->filled('tipoActividad')) {
            $ticket->tipoActividad = $request->input('tipoActividad');
        }
        // Compatibilidad: si vienen checkboxes individuales, mapear a 'clasificacion'
        $clasificacion = $request->input('clasificacion');
        if (!$clasificacion) {
            if ($request->has('clasifInterno')) {
                $clasificacion = 'Interno';
            } elseif ($request->has('clasifExterno')) {
                $clasificacion = 'Externo';
            }
        }
        if ($clasificacion) {
            $ticket->clasificacion = $clasificacion;
        }
        // Normalizar costo desde posibles campos (costoMXN, costo, costo_display)
        $costoRaw = $request->input('costoMXN', $request->input('costo', $request->input('costo_display')));
        $costoStr = is_string($costoRaw) ? preg_replace('/[^0-9\.\-]/', '', $costoRaw) : $costoRaw;
        $costoVal = ($costoStr !== null && $costoStr !== '') ? (float) $costoStr : null;

        // Solo marcar Preventivo si hay fecha programada + tipoActividad + clasificacion + costo válido
        $preventivoFields = !empty($fechaProgramada) && $request->filled('tipoActividad') && !empty($clasificacion);
        if ($preventivoFields) {
            // Validar costo requerido según la clasificación
            if ($costoVal === null) {
                return back()->withErrors(['costoMXN' => 'El costo es requerido para Mantenimiento Preventivo.'])->withInput();
            }
            if ($clasificacion === 'Externo' && $costoVal <= 0) {
                return back()->withErrors(['costoMXN' => 'Para clasificación Externo el costo debe ser mayor a 0.'])->withInput();
            }
            if ($clasificacion === 'Interno' && $costoVal < 0) {
                return back()->withErrors(['costoMXN' => 'Para clasificación Interno el costo no puede ser negativo.'])->withInput();
            }
            // Asignar costo validado
            $ticket->costoMXN = $costoVal;
            // Programar fecha/hora y marcar Preventivo
            try {
                $dt = new \DateTime($fechaProgramada);
                $hora = is_null($horaProgramada) || $horaProgramada === '' ? 9 : (int) $horaProgramada;
                $min = is_null($minProgramado) || $minProgramado === '' ? 0 : (int) $minProgramado;
                $dt->setTime($hora, $min);
                $ticket->fCompromisoMantenimiento = $dt->format('Y-m-d H:i:s');
                $ticket->tipo = 'Preventivo';
            } catch (\Exception $e) {
                // Si la fecha no es válida, mantener Correctivo
            }
        } else {
            // Si no es preventivo, guardar costo si fue proporcionado y es válido (>=0)
            if ($costoVal !== null && $costoVal >= 0) {
                $ticket->costoMXN = $costoVal;
            }
        }
        $ticket->save();

        // dd( $ticket);
        return redirect()->route('mantenimiento.index')->with('success', '¡Ticket de Mantenimiento creado correctamente!');
    }

    // Método para generar el folio del mantenimiento basado en la unidad
    private function generarFolioMantenimiento($unidadId)
    {

        // Obtener el nombre o inicial de la unidad para personalizar el folio
        $unidad = DB::table('unidad')->where('idUnidad', $unidadId)->first();

        if (!$unidad) {
            return null; // Manejar el error de alguna forma
        }

        $prefix = 'M' . substr(now()->year, -2); // Prefijo 'M' seguido de los últimos dos dígitos del año

        // Buscar el último ticket de mantenimiento creado en esa unidad
        $lastMantenimiento = ModuloMantenimiento::whereHas('habitacionLugar.area', function ($query) use ($unidadId) {
            $query->where('unidad_idUnidad', $unidadId);
        })->orderBy('idModuloMantenimiento', 'desc')->first();

        // Si existe un mantenimiento previo, incrementamos el folio
        if ($lastMantenimiento) {
            $lastFolio = (int) substr($lastMantenimiento->folioMantenimiento, strlen($prefix));
            return $prefix . str_pad($lastFolio + 1, 5, '0', STR_PAD_LEFT);
        }

        return $prefix . '00001';
    }


    public function asignarAnfitrion($idModuloMantenimiento)
    {
        $ticket = ModuloMantenimiento::findOrFail($idModuloMantenimiento);

        // Obtener el nombre del departamento de la etiqueta, accediendo a través de la relación `departamento`
        $departamentoEtiqueta = $ticket->etiqueta->departamentoTicket->departamento->nombre_departamento ?? 'Departamento no disponible';

        // Reutilizamos las funciones para definir prioridad y estatus CSS
        $clasePrioridad = $this->getClasePrioridad($ticket->prioridadMantenimiento);
        $colorEstatus = $this->getColorEstatus($ticket->estatusMantenimiento);

        return view('mantenimiento.asignarAnfitrion', compact('ticket', 'clasePrioridad', 'colorEstatus', 'departamentoEtiqueta'));
    }

    public function asignarAnfitrionStore(Request $request)
    {
        // Validación de los datos del formulario
        $validated = $request->validate([
            'usuarioAsignadoMantenimiento' => 'required|string',
            'idModuloMantenimiento' => 'required|exists:modulomantenimiento,idModuloMantenimiento',
            'fCompromisoMantenimiento' => 'required|date|after_or_equal:today',
        ]);

        // Buscar el ticket de mantenimiento
        $ticket = ModuloMantenimiento::findOrFail($validated['idModuloMantenimiento']);

        // Actualizar el estatus, usuario asignado y fecha de compromiso
        $ticket->estatusMantenimiento = 'En progreso';
        $ticket->usuarioAsignadoMantenimiento = $validated['usuarioAsignadoMantenimiento'];
        $ticket->fCompromisoMantenimiento = $validated['fCompromisoMantenimiento'];
        $ticket->save();

        return redirect()->route('mantenimiento.index', ['origin' => 'mantenimientoInterno'])->with('message', 'Anfitrión asignado y fecha de compromiso establecida correctamente.');
    }

    // Mostrar la vista de completar un ticket
    public function completarTicket($idModuloMantenimiento)
    {
        $ticket = ModuloMantenimiento::findOrFail($idModuloMantenimiento);

        // Obtener el nombre del departamento de la etiqueta, accediendo a través de la relación `departamento`
        $departamentoEtiqueta = $ticket->etiqueta->departamentoTicket->departamento->nombre_departamento ?? 'Departamento no disponible';

        // Reutilizamos las funciones para definir prioridad y estatus CSS
        $clasePrioridad = $this->getClasePrioridad($ticket->prioridadMantenimiento);
        $colorEstatus = $this->getColorEstatus($ticket->estatusMantenimiento);

        // Aseguramos pasar la variable $departamentoEtiqueta a la vista
        return view('mantenimiento.completar', compact('ticket', 'clasePrioridad', 'colorEstatus', 'departamentoEtiqueta'));
    }


    // Completar el ticket y registrar el tiempo productivo
    public function completarTicketStore(Request $request)
    {
        $request->validate([
            'idModuloMantenimiento' => 'required|exists:modulomantenimiento,idModuloMantenimiento',
            'comentarioFinalMantenimiento' => 'nullable|string|max:200',
        ]);

        $ticket = ModuloMantenimiento::findOrFail($request->idModuloMantenimiento);

        // Verificar si existe un tiempo de inicio
        $inicio = new Carbon($ticket->tiemposEstatus[0]->fProgresoMantenimiento);
        $fin = now();

        // Calcular el tiempo trabajado
        $tiempoProductivo = $this->calcularHorasLaborales($inicio, $fin);

        // Registrar el tiempo productivo en la tabla de tiempos de estatus
        EstatusTiempoMantenimiento::updateOrCreate(
            ['idModuloMantenimiento' => $ticket->idModuloMantenimiento],
            ['tiempoActividad' => $tiempoProductivo, 'fCompletadoMantenimiento' => $fin]
        );

        $ticket->estatusMantenimiento = 'Completado';

        // Guardar el comentarioFinalMantenimiento si está presente
        if ($request->filled('comentarioFinalMantenimiento')) {
            $ticket->comentarioFinalMantenimiento = $request->comentarioFinalMantenimiento;
        }

        $ticket->save();

        return redirect()->route('mantenimiento.index', ['origin' => 'mantenimientoInterno'])->with('message', 'Ticket completado correctamente.');
    }


    // Mostrar la vista de completar un ticket
    public function cerrarTicket($idModuloMantenimiento)
    {
        $ticket = ModuloMantenimiento::findOrFail($idModuloMantenimiento);

        // Obtener el nombre del departamento de la etiqueta, accediendo a través de la relación `departamento`
        $departamentoEtiqueta = $ticket->etiqueta->departamentoTicket->departamento->nombre_departamento ?? 'Departamento no disponible';

        // Reutilizamos las funciones para definir prioridad y estatus CSS
        $clasePrioridad = $this->getClasePrioridad($ticket->prioridadMantenimiento);
        $colorEstatus = $this->getColorEstatus($ticket->estatusMantenimiento);

        // Aseguramos pasar la variable $departamentoEtiqueta a la vista
        return view('mantenimiento.cerrar', compact('ticket', 'clasePrioridad', 'colorEstatus', 'departamentoEtiqueta'));
    }

    public function cerrarTicketStore(Request $request)
    {
        $request->validate([
            'idModuloMantenimiento' => 'required|exists:modulomantenimiento,idModuloMantenimiento',
        ]);

        $ticket = ModuloMantenimiento::findOrFail($request->idModuloMantenimiento);
        $ticket->estatusMantenimiento = 'Cerrado';
        $ticket->save();

        return redirect()->route('mantenimiento.index', ['origin' => 'mantenimientoInterno'])->with('message', 'Ticket cerrado correctamente.');
    }


    public function comentariosTicket($idModuloMantenimiento)
    {
        // Obtener el ticket
        $ticket = ModuloMantenimiento::findOrFail($idModuloMantenimiento);

        // Verificar cuántos comentarios tiene el ticket
        $comentariosCount = DB::table('seguimiento_mantenimiento')
            ->where('idModuloMantenimiento', $ticket->idModuloMantenimiento)
            ->count();

        // Si ya tiene 3 o más comentarios, redirigir y mostrar un mensaje
        if ($comentariosCount >= 3) {
            return redirect()->route('mantenimiento.index', ['origin' => 'mantenimientoInterno'])
                ->with('error', 'Este ticket ya tiene 3 comentarios, no se puede agregar más.');
        }

        // Obtener el nombre del departamento de la etiqueta, accediendo a través de la relación `departamento`
        $departamentoEtiqueta = $ticket->etiqueta->departamentoTicket->departamento->nombre_departamento ?? 'Departamento no disponible';

        // Reutilizamos las funciones para definir prioridad y estatus CSS
        $clasePrioridad = $this->getClasePrioridad($ticket->prioridadMantenimiento);
        $colorEstatus = $this->getColorEstatus($ticket->estatusMantenimiento);

        // Aseguramos pasar la variable $departamentoEtiqueta a la vista
        return view('mantenimiento.comentarios', compact('ticket', 'clasePrioridad', 'colorEstatus', 'departamentoEtiqueta'));
    }


    public function comentariosTicketStore(Request $request)
    {
        // Validación de los datos recibidos
        $request->validate([
            'idModuloMantenimiento' => 'required|exists:modulomantenimiento,idModuloMantenimiento',
            'comentario' => 'required|string|max:500',
            'evidenciaseguimiento' => 'nullable|file|mimes:jpg,jpeg,png,pdf|max:2048', // Permitir imágenes y PDF, máximo 2MB
        ], [
            'evidenciaseguimiento.mimes' => 'El archivo de evidencia debe ser de tipo: jpg, jpeg, png, pdf.',
            'evidenciaseguimiento.max' => 'El archivo de evidencia no debe exceder los 2 MB.',
        ]);

        // Obtener el ticket de la base de datos
        $ticket = ModuloMantenimiento::findOrFail($request->idModuloMantenimiento);

        // Verificar si ya existen 3 comentarios para el ticket
        $comentariosCount = DB::table('seguimiento_mantenimiento')
            ->where('idModuloMantenimiento', $ticket->idModuloMantenimiento)
            ->count();

        if ($comentariosCount >= 3) {
            return redirect()->route('mantenimiento.index', ['origin' => 'mantenimientoInterno'])
                ->with('error', 'Este ticket ya tiene 3 comentarios, no se puede agregar un comentario más.');
        }

        // Inicializamos la variable de evidenciaNombre como null
        $evidenciaNombre = null;

        // Subir la evidencia si existe
        if ($request->hasFile('evidenciaseguimiento')) {
            // Asegurarse de que la carpeta de evidencias existe
            if (!Storage::exists('evidencias')) {
                Storage::makeDirectory('evidencias'); // Crea la carpeta si no existe
            }

            // Obtener el nombre de la unidad para personalizar el nombre del archivo
            $unidad = DB::table('unidad')->where('idUnidad', $ticket->habitacionlugar->area->unidad_idUnidad)->first();
            $unidadInicial = substr($unidad->nombreUnidad, 0, 3); // Tomar las tres primeras letras del nombre de la unidad

            // Generar un número aleatorio
            $random = rand(1, 10000000); // Puedes ajustar el rango según lo que necesites

            // Generar el nombre del archivo personalizado
            $folio = $ticket->folioMantenimiento;
            $extension = $request->file('evidenciaseguimiento')->getClientOriginalExtension();
            $evidenciaNombre = 'Seguimiento_evidencias_' . $unidadInicial . '_' . $folio . '_' . $random . '.' . $extension;

            // Verificar si es imagen para optimizar
            if (in_array(strtolower($extension), ['jpg', 'jpeg', 'png', 'webp'])) {
                $manager = new \Intervention\Image\ImageManager(new \Intervention\Image\Drivers\Gd\Driver());
                $image = $manager->read($request->file('evidenciaseguimiento'));
                $image->scale(width: 1024);
                $encoded = $image->toJpeg(80);
                Storage::put('evidencias/' . $evidenciaNombre, $encoded);
            } else {
                // Si es PDF guardar directo
                $request->file('evidenciaseguimiento')->storeAs('evidencias', $evidenciaNombre);
            }
        }

        // Guardar en la tabla `seguimiento_mantenimiento` usando el modelo
        if ($request->filled('comentario')) {
            SeguimientoMantenimiento::create([
                'comentario' => $request->comentario,  // Guardamos el comentario
                'fechaseguimiento' => now(),  // Guardamos la fecha y hora actual del seguimiento
                'evidenciaseguimiento' => $evidenciaNombre, // Si no hay evidencia, esto será null
                'idModuloMantenimiento' => $ticket->idModuloMantenimiento,  // Relacionamos con el ID del ticket
                'anfitrionseguimiento' => Auth::user()->nombreUsuario . ' ' . Auth::user()->apPaternoUsuario,
            ]);
        }

        // Guardamos el ticket
        $ticket->save();

        // Redirigir con un mensaje de éxito
        return redirect()->route('mantenimiento.index', ['origin' => 'mantenimientoInterno'])->with('message', 'Se agregó 1 comentario correctamente.');
    }

    public function consultarEstadisticas(Request $request)
    {
        $unidadId = session('unidad_id');

        $fechaInicio = $request->input('fechaInicio', date('Y-m-01'));
        $fechaFin = $request->input('fechaFin', date('Y-m-t'));
        $fechaInicioParseada = Carbon::parse($fechaInicio)->startOfDay();
        $fechaFinParseada = Carbon::parse($fechaFin)->endOfDay();
        $habitacionHuesped = $request->input('habitacionHuesped', 0);
        $etiquetaMantenimiento = $request->input('etiquetaMantenimiento', 0);
        $moduleRedirect = $request->input('origin', 'mantenimientoExterno');
        $query = ModuloMantenimiento::with(['habitacionLugar', 'etiqueta', 'estatusTiempo' => function ($query) {
            $query->select('idModuloMantenimiento', 'fCerradoMantenimiento', 'fCreacionPendienteMantenimiento', 'tiempoActividad');
        }])
            ->where(function ($query) use ($fechaInicioParseada, $fechaFinParseada) {
                // Rango de fechas para fCreacionMantenimiento
                $query->WhereBetween('fCreacionMantenimiento', [$fechaInicioParseada, $fechaFinParseada]);
            })
            ->where('estatusMantenimiento', 'Cerrado')
            ->whereHas('habitacionLugar.area.unidad', function ($q) use ($unidadId) {
                $q->where('idUnidad', $unidadId);
            });

        if ($habitacionHuesped != 0) {
            $query->where('habitacionLugar_idHL', $habitacionHuesped);
        }
        if ($etiquetaMantenimiento != 0) {
            $query->where('etiqueta_idEtiqueta', $etiquetaMantenimiento);
        }
        $ticketsMantenimiento = $query->orderBy('idModuloMantenimiento', 'desc')->get();
        if ($ticketsMantenimiento->isEmpty()) {
            return view('mantenimiento.estadisticas', [
                'tickets' => [],
                'estadisticas' => [],
                'mensaje' => 'No se han encontrado resultados.',
                'fechaInicio' => $fechaInicio,
                'fechaFin' => $fechaFin,
                'habitacionHuesped' => $habitacionHuesped,
                'etiquetaMantenimiento' => $etiquetaMantenimiento,
                'habitaciones' => HabitacionLugar::all(),
                'etiquetas' => Etiqueta::all(),
                'moduleRedirect' => $moduleRedirect
            ]);
        }

        $estadisticas = $this->calcularEstadisticas($ticketsMantenimiento);

        return view('mantenimiento.estadisticas', [
            'tickets' => $ticketsMantenimiento,
            'estadisticas' => $estadisticas,
            'fechaInicio' => $fechaInicio,
            'fechaFin' => $fechaFin,
            'habitacionHuesped' => $habitacionHuesped,
            'etiquetaMantenimiento' => $etiquetaMantenimiento,
            'habitaciones' => HabitacionLugar::all(),
            'etiquetas' => Etiqueta::all(),
            'moduleRedirect' => $moduleRedirect
        ]);
    }
    public function diagramaGantt()
    {
        return view('mantenimiento.diagrama_gantt');
    }

    public function mantenimientoEstadisticas(Request $request)
    {
        $unidadId = session('unidad_id');

        $fechaInicio = $request->input('fechaInicio', date('Y-m-01'));
        $fechaFin = $request->input('fechaFin', date('Y-m-t'));
        $fechaInicioParseada = Carbon::parse($fechaInicio)->startOfDay();
        $fechaFinParseada = Carbon::parse($fechaFin)->endOfDay();
        $habitacionHuesped = $request->input('habitacionHuesped', 0);
        $etiquetaMantenimiento = $request->input('etiquetaMantenimiento', 0);
        $query = ModuloMantenimiento::with(['habitacionLugar', 'etiqueta', 'estatusTiempo' => function ($query) {
            $query->select('idModuloMantenimiento', 'fCerradoMantenimiento', 'fCreacionPendienteMantenimiento', 'tiempoActividad');
        }])
            ->where(function ($query) use ($fechaInicioParseada, $fechaFinParseada) {
                // Rango de fechas para fCreacionMantenimiento
                $query->WhereBetween('fCreacionMantenimiento', [$fechaInicioParseada, $fechaFinParseada]);
            })
            ->where('estatusMantenimiento', 'Cerrado')
            ->whereHas('habitacionLugar.area.unidad', function ($q) use ($unidadId) {
                $q->where('idUnidad', $unidadId);
            });

        if ($habitacionHuesped != 0) {
            $query->where('habitacionLugar_idHL', $habitacionHuesped);
        }
        if ($etiquetaMantenimiento != 0) {
            $query->where('etiqueta_idEtiqueta', $etiquetaMantenimiento);
        }

        $ticketsMantenimiento = $query->orderBy('idModuloMantenimiento', 'desc')->get();

        return response()->json($ticketsMantenimiento);
    }

    public function calcularEstadisticas($ticketsMantenimiento)
    {
        $totalTiempoProductivo = 0;
        $totalTiempoEstimado = 0;
        $totalRegistros = $ticketsMantenimiento->count();

        foreach ($ticketsMantenimiento as $ticket) {
            if (isset($ticket->estatusTiempo->tiempoActividad)) {
                $tiempoProductivo = explode(':', $ticket->estatusTiempo->tiempoActividad);
                $horas = isset($tiempoProductivo[0]) ? (int) $tiempoProductivo[0] : 0;
                $minutos = isset($tiempoProductivo[1]) ? (int) $tiempoProductivo[1] : 0;
                $segundos = isset($tiempoProductivo[2]) ? (int) $tiempoProductivo[2] : 0;
                $totalTiempoProductivo += ($horas * 3600) + ($minutos * 60) + $segundos;
            }

            if (isset($ticket->etiqueta->tiempoEtiqueta)) {
                $totalTiempoEstimado += $ticket->etiqueta->tiempoEtiqueta * 60;
            }
        }
        //    Tiempos totales convertidos en horas y minutos
        $totalHoursMinsProductivo = $this->convertToHoursMins($totalTiempoProductivo, '%02d:%02d:%02d');
        $totalHoursMinsEstimado = $this->convertToHoursMins($totalTiempoEstimado, '%02d:%02d:%02d');

        $promedioTiempoProductivo = $totalRegistros > 0 ? $totalTiempoProductivo / $totalRegistros : 0;
        //  Se mide de manera inversa para obtener el porcentaje de eficiencia ya que los tiempos de productividad son mayores a los tiempos estimados
        $porcentajeCumplimiento =  $totalTiempoProductivo > 0
            ? min(($totalTiempoEstimado / $totalTiempoProductivo) * 100, 100)
            : 0;

        // convertir promedios a horas, minutos y segundos
        $promedioHoursMinsProductivo = $this->convertToHoursMins($promedioTiempoProductivo, '%02d:%02d:%02d');
        return [
            'totalRegistros' => $totalRegistros,
            'totalTiempoActivo' => $totalHoursMinsProductivo,
            'totalTiempoEstimado' => $totalHoursMinsEstimado,
            'promedioTiempoProductivo' => $promedioHoursMinsProductivo,
            'porcentajeCumplimiento' => (float) number_format($porcentajeCumplimiento, 2),

        ];
    }

    public function exportExcel(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

        if (!$unidadId) {
            return redirect()->route('login')->withErrors('No se ha encontrado una unidad válida.');
        }

        // Fechas de inicio y fin aplicadas por el usuario
        $fechaInicio = $request->input('fechaInicio', date('Y-m-01'));
        $fechaFin = $request->input('fechaFin', date('Y-m-t'));

        // Filtros adicionales
        $habitacionHuesped = $request->input('habitacionHuesped', 0);
        $etiquetaMantenimiento = $request->input('etiquetaMantenimiento', 0);
        $fechaInicioParseada = Carbon::parse($fechaInicio)->startOfDay();
        $fechaFinParseada = Carbon::parse($fechaFin)->endOfDay();
        $tipoWorkOrder = $request->input('tipo');
        // Construir la consulta de tickets de mantenimiento
        $query = ModuloMantenimiento::with(['habitacionLugar', 'etiqueta', 'estatusTiempo'])
            ->whereBetween('fCreacionMantenimiento', [$fechaInicioParseada, $fechaFinParseada])
            ->when(!empty($tipoWorkOrder), function ($query) use ($tipoWorkOrder) {
                $query->where('tipo', $tipoWorkOrder);
            })
            ->where('estatusMantenimiento', 'Cerrado')
            ->whereHas('habitacionLugar.area.unidad', function ($q) use ($unidadId) {
                $q->where('idUnidad', $unidadId);
            });

        // Aplicar filtros adicionales si están seleccionados
        if ($habitacionHuesped != 0) {
            $query->where('habitacionLugar_idHL', $habitacionHuesped);
        }
        if ($etiquetaMantenimiento != 0) {
            $query->where('etiqueta_idEtiqueta', $etiquetaMantenimiento);
        }

        // Obtener los tickets
        $ticketsMantenimiento = $query->get();

        // Calcular estadísticas generales
        $calculatedStatistics = $this->calcularEstadisticas($ticketsMantenimiento);
        $totalTickets = count($ticketsMantenimiento);
        $totalTiempoProductivo = $ticketsMantenimiento->sum(function ($ticket) {
            $parts = explode(':', $ticket->estatusTiempo->tiempoActividad);
            return ($parts[0] * 3600) + ($parts[1] * 60) + $parts[2];
        });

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
            ->setCellValue('A8', 'Porcentaje de Cumplimiento:')
            ->setCellValue('B8', $calculatedStatistics['porcentajeCumplimiento'] . '%');

        // Encabezados de la tabla de resultados
        $sheet->setCellValue('A10', 'Folio')
            ->setCellValue('B10', 'Habitación')
            ->setCellValue('C10', 'Etiqueta')
            ->setCellValue('D10', 'Fecha de alta')
            ->setCellValue('E10', 'Hora de alta')
            ->setCellValue('F10', 'Fecha de cierre')
            ->setCellValue('G10', 'Hora de cierre')
            ->setCellValue('H10', 'Tiempo Productivo')
            ->setCellValue('I10', 'Tipo de Mantenimiento')
        ;

        // Rellenar los datos de los tickets filtrados
        foreach ($ticketsMantenimiento as $index => $ticket) {
            $row = $index + 11;
            $sheet->setCellValue('A' . $row, $ticket->folioMantenimiento)
                ->setCellValue('B' . $row, $ticket->habitacionLugar->nombreHL)
                ->setCellValue('C' . $row, $ticket->etiqueta->nombreEtiqueta)
                ->setCellValue('D' . $row, $ticket->fCreacionMantenimiento ? \Carbon\Carbon::parse($ticket->fCreacionMantenimiento)->format('Y-m-d') : '')
                ->setCellValue('E' . $row, $ticket->fCreacionMantenimiento ? \Carbon\Carbon::parse($ticket->fCreacionMantenimiento)->format('H:i:s') : '')
                ->setCellValue('F' . $row, $ticket->estatusTiempo->fCerradoMantenimiento ? \Carbon\Carbon::parse($ticket->estatusTiempo->fCerradoMantenimiento)->format('Y-m-d') : '')
                ->setCellValue('G' . $row, $ticket->estatusTiempo->fCerradoMantenimiento ? \Carbon\Carbon::parse($ticket->estatusTiempo->fCerradoMantenimiento)->format('H:i:s') : '')
                ->setCellValue('H' . $row, $ticket->estatusTiempo->tiempoActividad)
                ->setCellValue('I' . $row, $ticket->tipo)
            ;
        }

        // Asignar nombre personalizado al archivo Excel
        $fileName = 'Reporte_Tickets_Mantenimiento_' . substr(session('nombreUnidad'), 0, 3) . '_' . now()->format('Ymd_His') . '.xlsx';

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
