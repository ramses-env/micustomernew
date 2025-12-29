<?php

namespace App\Http\Controllers;

use App\Models\ModuloGlitch;
use App\Models\HabitacionLugar;
use App\Models\Area;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\File;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;

class GlitchController extends Controller
{
    // Mostrar la vista de glitches con filtro de fechas y búsqueda
    public function index(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $idUser = Auth::id();
        if (!$unidadId) {
            return redirect()->route('login')->withErrors('No se ha encontrado una unidad válida.');
        }

        // Fechas de inicio y fin
        $fechaInicio = $request->input('fechaInicio', date('Y-m-d'));
        $fechaFin = $request->input('fechaFin', date('Y-m-d'));

        // Término de búsqueda
        $searchTerm = $request->input('searchTerm');

        // Obtener los glitches filtrados
        $glitches = $this->obtenerGlitches($fechaInicio, $fechaFin, $unidadId, $searchTerm);

        // Inicialización de contadores por estado de los glitches
        $statusCounts = $this->contarEstados($glitches);

        // Retornar la vista con los glitches filtrados y los contadores de estado
        return view('glitch.index', compact('glitches', 'statusCounts', 'fechaInicio', 'fechaFin', 'searchTerm','idUser'));
    }

    // Método modular para obtener los glitches
    public function obtenerGlitches($fechaInicio = null, $fechaFin = null, $unidadId = null, $searchTerm = null)
    {
        $query = ModuloGlitch::with('habitacionlugar.area.unidad', 'usuario');

        // Filtrar por unidad
        if ($unidadId) {
            $query->whereHas('habitacionlugar.area', function ($query) use ($unidadId) {
                $query->where('unidad_idUnidad', '=', $unidadId);
            });
        }

        // Filtrar por fechas
        if ($fechaInicio && $fechaFin) {
            $query->whereBetween(DB::raw('DATE(fcreacionGlitch)'), [$fechaInicio, $fechaFin]);
        }

        // Filtrar por término de búsqueda
        if (!empty($searchTerm)) {
            $query->where(function ($query) use ($searchTerm) {
                $query->where('nombreHuespedGlitch', 'like', '%' . $searchTerm . '%')
                    ->orWhere('folioGlitch', 'like', '%' . $searchTerm . '%')
                    ->orWhere('estatusGlitch', 'like', '%' . $searchTerm . '%')
                    ->orWhereHas('usuario', function ($query) use ($searchTerm) {
                        $query->where('nombreUsuario', 'like', '%' . $searchTerm . '%');
                    })
                    ->orWhereHas('habitacionlugar', function ($query) use ($searchTerm) {
                        $query->where('nombreHL', 'like', '%' . $searchTerm . '%');
                    });
            });
        }

        return $query->orderBy('idModuloGlitch', 'desc')->get();
    }

    // Función para contar los estados
    private function contarEstados($objetos)
    {
        $statusCounts = [
            'total' => $objetos->count(),
            'Pendiente' => 0,
            'Completado' => 0,
        ];

        foreach ($objetos as $objeto) {
            if (isset($statusCounts[$objeto->estatusGlitch])) {
                $statusCounts[$objeto->estatusGlitch]++;
            }
        }

        return $statusCounts;
    }

    // Mostrar formulario para crear glitch
    public function create()
    {
        $habitaciones = HabitacionLugar::all();
        return view('glitch.create', compact('habitaciones'));
    }


    // Guardar un nuevo glitch
    public function store(Request $request)
{
    Log::info('Inicio del método store, datos recibidos:', $request->all());
    try {
        // Registrar lo que se recibe en el request en el log
        Log::info('Datos recibidos al ingresar un glitch:', $request->all());

        // Validar los datos del formulario
        $validated = $request->validate([
            'nombreHuesped' => 'required|string|max:255',
            'ingresosGlitch' => 'required|numeric|min:0',
            'idHabitacionHuesped' => 'required|exists:habitacionlugar,idHL',
            'idHL' => 'required|exists:habitacionlugar,idHL',
            'descripcionGlitch' => 'required|string|max:1000',
            'llegadaHuesped' => 'nullable|date',
            'salidaHuesped' => 'nullable|date',
        ]);

        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

        if (!$unidadId) {
            return back()->withErrors(['error' => 'No se encontró una unidad válida.']);
        }
        
        $nombreHL = DB::table(table: 'habitacionlugar')
        ->where(column :'idHL', operator: $validated['idHabitacionHuesped'])
        ->value(column: 'nombreHL');

        $glitch = new ModuloGlitch();
        $glitch->folioGlitch = $this->generarFolioGlitch($unidadId); // Generar folio por unidad
        $glitch->estatusGlitch = 'Pendiente'; // Estado inicial
        $glitch->nombreHuespedGlitch = $validated['nombreHuesped'];
        $glitch->habitacionHuespedGlitch = 'Habitación - ' . ($nombreHL);
        $glitch->descripcionGlitch = $validated['descripcionGlitch'];
        $glitch->ingresosGlitch = $validated['ingresosGlitch'];
        $glitch->fcreacionGlitch = now();
        $glitch->habitacionLugar_idHL = $validated['idHL'];
        $glitch->llegadaHuespedGlitch = $validated['llegadaHuesped'];
        $glitch->salidaHuespedGlitch = $validated['salidaHuesped'];
        $glitch->usuario_idUsuario = Auth::id();
        $glitch->save();

        return redirect()->route('glitch.index')->with('message', 'Glitch creado correctamente.');
    } catch (\Exception $e) {
        return back()->withErrors(['error' => 'Hubo un problema al crear el glitch.']);
    }
}


    // Método para generar el folio del glitch basado en la unidad
    private function generarFolioGlitch($unidadId)
    {
        // Obtener el nombre o inicial de la unidad para personalizar el folio
        $unidad = DB::table('unidad')->where('idUnidad', $unidadId)->first();

        if (!$unidad) {
            return null; // Manejar el error de alguna forma
        }

        $prefix = 'G' . substr(now()->year, -2); // Prefijo 'G' seguido de los últimos dos dígitos del año

        // Buscar el último glitch creado en esa unidad
        $lastGlitch = ModuloGlitch::whereHas('habitacionlugar.area', function ($query) use ($unidadId) {
            $query->where('unidad_idUnidad', $unidadId);
        })->orderBy('idModuloGlitch', 'desc')->first();

        // Si existe un glitch previo, incrementamos el folio
        if ($lastGlitch) {
            $lastFolio = (int) substr($lastGlitch->folioGlitch, strlen($prefix));
            return $prefix . str_pad($lastFolio + 1, 5, '0', STR_PAD_LEFT);
        }
        return $prefix . '00001';
    }



    // Mostrar el formulario para actualizar un glitch específico
    public function actualizarGlitch($idModuloGlitch)
    {
        $glitch = ModuloGlitch::findOrFail($idModuloGlitch);
        return view('glitch.actualizarGlitch', compact('glitch'));
    }

    //  
    public function actualizarGlitchStore(Request $request)
    {
        try {
            // Validar los datos recibidos del formulario
            $request->validate([
                'anfitrionGlitch' => 'required|string|max:255',
                'solucionGlitch' => 'required|string|max:1000',
                'costosGlitch' => 'required|numeric|min:0',
                'evidenciaGlitch' => 'nullable|mimes:jpg,jpeg,png,pdf|max:2048', // Permitir imágenes y PDF
            ]);

            // Obtener el glitch a actualizar
            $idModuloGlitch = $request->input('idModuloGlitch');
            $glitch = ModuloGlitch::findOrFail($idModuloGlitch);

            // Subir la evidencia si existe
            if ($request->hasFile('evidenciaGlitch')) {
                // Asegurarse de que la carpeta de evidencias existe
                if (!Storage::exists('evidencias')) {
                    Storage::makeDirectory('evidencias'); // Crea la carpeta si no existe
                }

                // Obtener el nombre de la unidad para personalizar el nombre del archivo
                $unidad = DB::table('unidad')->where('idUnidad', $glitch->habitacionlugar->area->unidad_idUnidad)->first();
                $unidadInicial = substr($unidad->nombreUnidad, 0, 3); // Tomar las tres primeras letras del nombre de la unidad

                // Generar el nombre del archivo personalizado
                $folio = $glitch->folioGlitch;
                $extension = $request->file('evidenciaGlitch')->getClientOriginalExtension();
                $evidenciaNombre = 'Glitch_evidencias_' . $unidadInicial . '_' . $folio . '.' . $extension;

                // Guardar el archivo con el nombre personalizado en la carpeta '/evidencias'
                $request->file('evidenciaGlitch')->storeAs('evidencias', $evidenciaNombre);

                // Actualizar el nombre que se guarda en la base de datos
                $glitch->evidenciaGlitch = $evidenciaNombre;

            }

            // Actualizar los datos del glitch
            $glitch->anfitrionGlitch = $request->input('anfitrionGlitch');
            $glitch->solucionGlitch = $request->input('solucionGlitch');
            $glitch->costosGlitch = $request->input('costosGlitch');

            // Si el estatus no es "Completado", actualizarlo y registrar la fecha de cierre
            if ($glitch->estatusGlitch !== 'Completado') {
                $glitch->estatusGlitch = 'Completado';
                $glitch->fcierreGlitch = now();
            }

            // Calcular el balance
            $glitch->balanceGlitch = $glitch->ingresosGlitch - $glitch->costosGlitch;

            // Guardar los cambios en la base de datos
            $glitch->save();


            // Redirigir con un mensaje de éxito
            return redirect()->route('glitch.index')->with('message', 'Glitch actualizado correctamente.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Hubo un problema al actualizar el glitch.']);
        }
    }

    public function visualizarGlitch($idModuloGlitch)
    {
        try {

            // Obtener el glitch con las relaciones necesarias
            $glitch = ModuloGlitch::with(['habitacionlugar.area', 'usuario'])
                ->find($idModuloGlitch);

            if (!$glitch) {
                return response()->json(['error' => 'Glitch no encontrado'], 404);
            }


            return response()->json(['glitch' => $glitch]);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 404);
        }
    }

    public function downloadEvidencia(Request $request, $idmoduloGlitch, $filename)
    {
        // try {
        //     $filePath = storage_path('app/evidencias/' . $filename);

        //     if (!File::exists($filePath)) {
        //         return response()->json(['error' => 'Archivo de evidencia no encontrado'], 404);
        //     }
        //     $file = Storage::disk('local')->path('evidencias/' . $filename);

        //     // return response()->download($filePath, $filename, [
        //     //     'Content-Type' => File::mimeType($filePath)
        //     // ]);
        //     return Storage::download('evidencias/' . $filename);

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


    // Método para obtener estadísticas de glitches
    public function consultarEstadisticas(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

        if (!$unidadId) {
            return redirect()->route('login')->withErrors('No se ha encontrado una unidad válida.');
        }

        // Fechas de inicio y fin
        $fechaInicio = $request->input('fechaInicio', date('Y-m-01'));
        $fechaFin = $request->input('fechaFin', date('Y-m-t'));

        // Área seleccionada
        $areaSeleccionada = $request->input('area', '');
        // Obtener las áreas disponibles para la unidad seleccionada
        $areas = Area::where('unidad_idUnidad', $unidadId)->pluck('nombreArea');

        // Obtener las estadísticas filtradas por unidad y fechas
        $estadisticas = $this->obtenerEstadisticas($fechaInicio, $fechaFin, $unidadId, $areaSeleccionada);
        // Obtener el presupuesto mensual para la unidad y fechas seleccionadas
        $presupuestoMensual = $this->obtenerPresupuesto($unidadId, $fechaInicio, $fechaFin);

        // Calcular estadísticas generales
        $totalGlitches = $estadisticas->sum('totalGlitches');
        $costoTotal = $estadisticas->sum('costoTotal');
        $ingresosTotales = $estadisticas->sum('ingresosTotales');
        $balance = $estadisticas->sum('balance');

        // Calcular el porcentaje de costos sobre los ingresos totales
        $porcentajeCostos = $ingresosTotales > 0 ? ($costoTotal / $ingresosTotales) * 100 : 'N/A';

        // Calcular el porcentaje del presupuesto gastado
        $porcentajeGastado = $presupuestoMensual > 0 ? ($costoTotal / $presupuestoMensual) * 100 : 0;

        // Verificar si hay estadísticas disponibles
        $hayEstadisticas = $totalGlitches > 0 || $costoTotal > 0 || $ingresosTotales > 0 || $balance > 0;
        return view('glitch.estadisticas', [
            'fechaInicio' => $fechaInicio,
            'fechaFin' => $fechaFin,
            'totalGlitches' => $totalGlitches,
            'costoTotal' => $costoTotal,
            'ingresosTotales' => $ingresosTotales,
            'balance' => $balance,
            'presupuestoMensual' => $presupuestoMensual,
            'porcentajeCostos' => $porcentajeCostos, // Aquí se pasa el valor a la vista
            'porcentajeGastado' => $porcentajeGastado,
            'estadisticas' => $estadisticas,
            'areas' => $areas,
            'areaSeleccionada' => $areaSeleccionada,
            'hayEstadisticas' => $hayEstadisticas,
        ]);
    }

    public function glitchEstadisticas(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

        if (!$unidadId) {
            return redirect()->route('login')->withErrors('No se ha encontrado una unidad válida.');
        }

        // Fechas de inicio y fin
        $fechaInicio = $request->input('fechaInicio', date('Y-m-01'));
        $fechaFin = $request->input('fechaFin', date('Y-m-t'));

        // Área seleccionada
        $areaSeleccionada = $request->input('area', '');

        // Obtener las estadísticas filtradas por unidad y fechas
        $estadisticas = $this->obtenerEstadisticas($fechaInicio, $fechaFin, $unidadId, $areaSeleccionada);
        $labels = $areaSeleccionada ? $estadisticas->pluck('nombreLugar') : $estadisticas->pluck('nombreArea');
        $totalGlitches = $estadisticas->pluck('totalGlitches');

        return response()->json([
            'labels' => $labels,
            'totalGlitches' => $totalGlitches,
        ]);
    }



    // Método para obtener estadísticas de glitches basado en las fechas y unidad seleccionada
    private function obtenerEstadisticas($fechaInicio, $fechaFin, $unidadId, $areaSeleccionada)
    {
        // Ajustar la fecha de fin para incluir el final del día
        $fechaFin = (new \DateTime($fechaFin))->setTime(23, 59, 59)->format('Y-m-d H:i:s');

        // Hacer la consulta usando las relaciones entre moduloGlitch, habitacionlugar y areas
        $query = ModuloGlitch::with(['habitacionlugar.area'])
            ->whereBetween('fcierreGlitch', [$fechaInicio, $fechaFin])
            ->whereHas('habitacionlugar.area', function ($query) use ($unidadId) {
                // Filtrar por la unidad seleccionada
                $query->where('unidad_idUnidad', '=', $unidadId);
            });

        // Filtrar por área si se selecciona
        if (!empty($areaSeleccionada)) {
            $query->whereHas('habitacionlugar.area', function ($query) use ($areaSeleccionada) {
                $query->where('nombreArea', '=', $areaSeleccionada);
            });

            // Agrupar por lugar si se selecciona un área específica
            $estadisticasAgrupadas = $query->get()->groupBy(function ($glitch) {
                return $glitch->habitacionlugar->nombreHL; // Agrupar por lugar
            })->map(function ($group) {
                return [
                    'nombreLugar' => $group->first()->habitacionlugar->nombreHL,
                    'totalGlitches' => $group->count(), // Contar glitches en el lugar
                    'costoPromedio' => $group->avg('costosGlitch'),
                    'costoTotal' => $group->sum('costosGlitch'),
                    'ingresosTotales' => $group->sum('ingresosGlitch'),
                    'balance' => $group->sum('balanceGlitch'),
                ];
            });
        } else {
            // Si no se selecciona un área, agrupar por área como antes
            $estadisticasAgrupadas = $query->get()->groupBy(function ($glitch) {
                return $glitch->habitacionlugar->area->nombreArea; // Agrupar por área
            })->map(function ($group) {
                return [
                    'nombreArea' => $group->first()->habitacionlugar->area->nombreArea,
                    'totalGlitches' => $group->count(), // Contar glitches en el área
                    'costoPromedio' => $group->avg('costosGlitch'),
                    'costoTotal' => $group->sum('costosGlitch'),
                    'ingresosTotales' => $group->sum('ingresosGlitch'),
                    'balance' => $group->sum('balanceGlitch'),
                ];
            });
        }

        return $estadisticasAgrupadas->values(); // Devuelve el arreglo con los datos agrupados
    }

    // Método para obtener el presupuesto mensual
    private function obtenerPresupuesto($unidadId, $fechaInicio, $fechaFin)
    {
        $fechaInicioObj = new \DateTime($fechaInicio);
        $fechaFinObj = new \DateTime($fechaFin);
        $mesInicio = (int) $fechaInicioObj->format('m');
        $anioInicio = (int) $fechaInicioObj->format('Y');
        $mesFin = (int) $fechaFinObj->format('m');
        $anioFin = (int) $fechaFinObj->format('Y');

        $presupuestoTotal = 0;

        for ($anio = $anioInicio; $anio <= $anioFin; $anio++) {
            $mesInicioIter = ($anio == $anioInicio) ? $mesInicio : 1;
            $mesFinIter = ($anio == $anioFin) ? $mesFin : 12;

            for ($mes = $mesInicioIter; $mes <= $mesFinIter; $mes++) {
                $mesNombre = $this->getMesNombre($mes);
                $presupuesto = DB::table('presupuestoglitch')
                    ->where('unidad_idUnidad', $unidadId)
                    ->where('mesPresupuestoGlitch', $mesNombre)
                    ->where('añoPresupuestoGlitch', $anio)
                    ->sum('cantidadPresupuestoGlitch');

                $presupuestoTotal += $presupuesto;
            }
        }

        return $presupuestoTotal;
    }

    // Método auxiliar para obtener el nombre del mes
    private function getMesNombre($mesNumero)
    {
        $meses = [
            1 => 'Enero',
            2 => 'Febrero',
            3 => 'Marzo',
            4 => 'Abril',
            5 => 'Mayo',
            6 => 'Junio',
            7 => 'Julio',
            8 => 'Agosto',
            9 => 'Septiembre',
            10 => 'Octubre',
            11 => 'Noviembre',
            12 => 'Diciembre',
        ];
        return $meses[$mesNumero] ?? '';
    }

    // Método para exportar estadísticas a Excel
    public function exportExcel(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

        // Validar que se haya encontrado una unidad válida
        if (!$unidadId) {
            return redirect()->route('login')->withErrors('No se ha encontrado una unidad válida.');
        }

        // Obtener el nombre de la unidad para el archivo Excel
        $unidad = DB::table('unidad')->where('idUnidad', $unidadId)->first();

        // Fechas de inicio y fin aplicadas por el usuario
        $fechaInicio = $request->input('fechaInicio', date('Y-m-01'));
        $fechaFin = $request->input('fechaFin', date('Y-m-t'));

        // Área seleccionada por el usuario
        $areaSeleccionada = $request->input('area', '');

        // Obtener las estadísticas para exportar según los filtros y la unidad correcta
        $estadisticas = $this->obtenerEstadisticas($fechaInicio, $fechaFin, $unidadId, $areaSeleccionada);

        // Calcular las estadísticas generales
        $totalGlitches = $estadisticas->sum('totalGlitches');
        $costoTotal = $estadisticas->sum('costoTotal');
        $ingresosTotales = $estadisticas->sum('ingresosTotales');
        $balance = $estadisticas->sum('balance');
        $presupuestoMensual = $this->obtenerPresupuesto($unidadId, $fechaInicio, $fechaFin);

        // Calcular el porcentaje de costos sobre los ingresos totales
        $porcentajeCostos = $ingresosTotales > 0 ? ($costoTotal / $ingresosTotales) * 100 : 'N/A';

        // Calcular el porcentaje del presupuesto gastado
        $porcentajeGastado = $presupuestoMensual > 0 ? ($costoTotal / $presupuestoMensual) * 100 : 0;

        // Crear el archivo Excel
        $spreadsheet = new Spreadsheet();
        $sheet = $spreadsheet->getActiveSheet();

        // Agregar la información general al Excel
        $sheet->setCellValue('A1', 'Unidad:');
        $sheet->setCellValue('B1', $unidad->nombreUnidad); // Unidad seleccionada correctamente
        $sheet->setCellValue('A2', 'Fecha Inicio:');
        $sheet->setCellValue('B2', $fechaInicio);
        $sheet->setCellValue('A3', 'Fecha Fin:');
        $sheet->setCellValue('B3', $fechaFin);
        $sheet->setCellValue('A4', 'Área Seleccionada:');
        $sheet->setCellValue('B4', $areaSeleccionada ?: 'Todas las Áreas');
        $sheet->setCellValue('A6', 'Total Glitches:');
        $sheet->setCellValue('B6', $totalGlitches);
        $sheet->setCellValue('A7', 'Costos Totales:');
        $sheet->setCellValue('B7', number_format($costoTotal, 2));
        $sheet->setCellValue('A8', 'Ingresos Totales:');
        $sheet->setCellValue('B8', number_format($ingresosTotales, 2));
        $sheet->setCellValue('A9', 'Balance:');
        $sheet->setCellValue('B9', number_format($balance, 2));
        $sheet->setCellValue('A10', 'Presupuesto Mensual:');
        $sheet->setCellValue('B10', number_format($presupuestoMensual, 2));
        $sheet->setCellValue('A11', 'Porcentaje de Costos:');
        $sheet->setCellValue('B11', $porcentajeCostos !== 'N/A' ? number_format($porcentajeCostos, 2) . '%' : 'N/A');
        $sheet->setCellValue('A12', 'Porcentaje del Presupuesto Gastado:');
        $sheet->setCellValue('B12', number_format($porcentajeGastado, 2) . '%');

        // Saltar una fila antes de los detalles por área/lugar
        $rowStart = 14;

        // Agregar encabezado de la tabla de áreas/lugares
        $sheet->setCellValue('A' . $rowStart, 'Área/Lugar');
        $sheet->setCellValue('B' . $rowStart, 'Total Glitches');
        $sheet->setCellValue('C' . $rowStart, 'Costo Promedio');
        $sheet->setCellValue('D' . $rowStart, 'Costo Total');
        $sheet->setCellValue('E' . $rowStart, 'Ingresos Totales');
        $sheet->setCellValue('F' . $rowStart, 'Balance');

        // Insertar los datos por áreas/lugares
        foreach ($estadisticas as $index => $estadistica) {
            $row = $index + $rowStart + 1; // Ajustar la fila después de los datos generales
            $sheet->setCellValue('A' . $row, $estadistica['nombreArea'] ?? 'N/A');
            $sheet->setCellValue('B' . $row, $estadistica['totalGlitches']);
            $sheet->setCellValue('C' . $row, number_format($estadistica['costoPromedio'], 2));
            $sheet->setCellValue('D' . $row, number_format($estadistica['costoTotal'], 2));
            $sheet->setCellValue('E' . $row, number_format($estadistica['ingresosTotales'], 2));
            $sheet->setCellValue('F' . $row, number_format($estadistica['balance'], 2));
        }

        // Asignar nombre personalizado al archivo
        $unidadInicial = substr($unidad->nombreUnidad, 0, 3); // Tomar las primeras 3 letras del nombre de la unidad
        $fileName = 'Glitch_reporte_' . $unidadInicial . '_' . now()->format('Ymd_His') . '.xlsx';

        // Guardar el archivo y devolverlo como descarga
        $writer = new Xlsx($spreadsheet);
        $writer->save($fileName);
        ob_clean(); // Limpiar buffer existente
        return response()->download($fileName)->deleteFileAfterSend(true);
    }
}
