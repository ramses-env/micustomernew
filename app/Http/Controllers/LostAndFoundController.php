<?php

namespace App\Http\Controllers;

use App\Models\ModuloLostAndFound;
use App\Models\HabitacionLugar;
use Barryvdh\DomPDF\Facade\Pdf as FacadePdf;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;
use PDF;
use Illuminate\Support\Facades\Storage;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;
use App\Models\Usuario;



class LostAndFoundController extends Controller
{

    // Mostrar la vista de Lost & Found con filtro de fechas y búsqueda
    public function index(Request $request)
    {
        // Obtener el id de la unidad usando el nuevo método
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $user = Auth::user();
        $idUser = Auth::id();
        $nombreDepartamento = $user->departamento->nombre_departamento;
        $this->actualizarEstatus(); // Actualizar estatus de los tickets

        if (empty($unidadId)) {
            return redirect()->route('login')->withErrors('No se ha encontrado una unidad válida en la sesión.');
        }

        // Fechas de inicio y fin (si no se proporcionan, se utiliza el día actual)
        $fechaInicio = $request->input('fechaInicio', date('Y-m-d'));
        $fechaFin = $request->input('fechaFin', date('Y-m-d'));

        // Obtener el término de búsqueda general
        $searchTerm = $request->input('searchTerm');

        // Obtener los objetos filtrados
        $objetos = $this->obtenerObjetos($fechaInicio, $fechaFin, $unidadId, $searchTerm);

        // Inicialización de contadores por estado de los objetos
        $statusCounts = $this->contarEstados($objetos);

        // Retornar la vista con los objetos filtrados y los contadores de estado
        return view('lost-found.index_old', compact('objetos', 'statusCounts', 'fechaInicio', 'fechaFin', 'searchTerm', 'nombreDepartamento', 'idUser'));
    }

    // Método modular para obtener los objetos
    public function obtenerObjetos($fechaInicio = null, $fechaFin = null, $unidadId = null, $searchTerm = null, $idModuloLyF = null)
    {
        // Definir la consulta base usando Eloquent
        $query = ModuloLostAndFound::with('habitacionlugar.area.unidad', 'usuario');

        // Si se pasa el ID de un objeto, filtrar por ese ID directamente y omitir otros filtros
        if ($idModuloLyF) {
            $query->where('idmoduloLyf', '=', $idModuloLyF);
        } else {
            // Filtrar por unidad si se proporciona
            if ($unidadId) {
                $query->whereHas('habitacionlugar.area', function ($query) use ($unidadId) {
                    $query->where('unidad_idUnidad', '=', $unidadId);
                });
            }

            // Filtrar por fechas si se proporcionan
            if ($fechaInicio && $fechaFin) {
                $query->whereBetween(DB::raw('DATE(fEntradaObjetoLyf)'), [$fechaInicio, $fechaFin]);
            }

            // Filtrar por término de búsqueda si se proporciona
            if (!empty($searchTerm)) {
                $query->where(function ($query) use ($searchTerm) {
                    $query->where('nombreObjetoLyf', 'like', '%' . $searchTerm . '%')
                        ->orWhere('folioLyf', 'like', '%' . $searchTerm . '%')
                        ->orWhere('estatusLyf', 'like', '%' . $searchTerm . '%')
                        ->orWhereHas('usuario', function ($query) use ($searchTerm) {
                            $query->where('nombreUsuario', 'like', '%' . $searchTerm . '%');
                        })
                        ->orWhereHas('habitacionlugar', function ($query) use ($searchTerm) {
                            $query->where('nombreHL', 'like', '%' . $searchTerm . '%');
                        });
                });
            }
        }

        // Ejecutar la consulta y retornar los resultados
        return $query->orderBy('idmoduloLyf', 'desc')->get();
    }

    // Visualizar detalles 
    public function visualizarLyF($idModuloLyF)
    {
        try {
            // Cargar el objeto con las relaciones necesarias
            $objeto = ModuloLostAndFound::with('habitacionlugar.area')->find($idModuloLyF);

            if (!$objeto) {
                return response()->json(['error' => 'Objeto LyF no encontrado'], 404);
            }

            // Validar la existencia de los datos relacionados
            $habitacionLugarInfo = $objeto->habitacionlugar && $objeto->habitacionlugar->area
                ? ($objeto->habitacionlugar->area->nombreArea ?? 'Área no asignada') . ' - ' . ($objeto->habitacionlugar->nombreHL ?? 'Lugar no asignado')
                : 'Habitación o Lugar no asignado';

            return response()->json([
                'objeto' => $objeto,
                'habitacionLugarInfo' => $habitacionLugarInfo,
            ]);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }


    public function downloadEvidencia(Request $request, $idmoduloLyf, $filename)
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


    // Función para contar los estados
    private function contarEstados($objetos)
    {
        $statusCounts = [
            'total' => $objetos->count(),
            'Pendiente' => 0,
            'Completado' => 0,
            'Vencido' => 0
        ];

        foreach ($objetos as $objeto) {
            if (isset($statusCounts[$objeto->estatusLyf])) {
                $statusCounts[$objeto->estatusLyf]++;
            }
        }

        return $statusCounts;
    }

    // Mostrar la vista de creación de un nuevo objeto perdido
    public function create()
    {
        $habitaciones = HabitacionLugar::all(); // Obtener las habitaciones o lugares
        $nombreAnfitrion = Auth::user()->nombreUsuario . ' ' . Auth::user()->apPaternoUsuario; // Nombre completo del usuario autenticado
        return view('lost-found.create', compact('habitaciones', 'nombreAnfitrion'));
    }

    // Almacenar el objeto perdido en la base de datos
    public function store(Request $request)
    {
        try {

            $request->validate([
                'nombreObjetoLyf' => 'required|string|max:500',
                'idHL' => 'required|exists:habitacionlugar,idHL',
                'nombreAnfitrionLyf' => 'required|string',
                'valorObjetoLyf' => 'required|in:0,1,2,3,4',
                'telefonoAnfitrionLyf' => 'nullable|string',
            ]);

            $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
            if (!$unidadId) {
                return back()->withErrors(['error' => 'No se pudo obtener la unidad.']);
            }

            $fVencimiento = $this->calcularFechaVencimiento($request->input('valorObjetoLyf'), now());

            // Crear el objeto
            $objeto = new ModuloLostAndFound();
            $objeto->folioLyf = $this->generarFolioLyF($unidadId);
            $objeto->nombreObjetoLyf = $request->input('nombreObjetoLyf');
            $objeto->habitacionLugar_idHL = $request->input('idHL');
            $objeto->nombreAnfitrionLyf = $request->input('nombreAnfitrionLyf');
            $objeto->valorObjetoLyf = $request->input('valorObjetoLyf');
            $objeto->telefonoAnfitrionLyf = $request->input('telefonoAnfitrionLyf') ?? '';
            $objeto->estatusLyf = 'Pendiente';
            $objeto->fEntradaObjetoLyf = now();
            $objeto->fVencimientoObjetoLyf = $fVencimiento;
            $objeto->usuario_idUsuario = Auth::id();
            $objeto->save();

            return redirect()->route('lost-found.index')->with('message', '¡Objeto registrado correctamente!');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Hubo un problema al crear el LyF.']);
        }
    }

    // Función para cambiar Estatus a Vencido
    public function actualizarEstatus()
    {
        $objetos = ModuloLostAndFound::where('estatusLyf', 'Pendiente')->get();

        foreach ($objetos as $objeto) {
            $fechaVencimiento = new \DateTime($objeto->fVencimientoObjetoLyf);
            /* $ahora = new \DateTime('2025-10-07'); */ // Fecha para pruebas
            $ahora = new \DateTime();


            if ($ahora >= $fechaVencimiento) {
                $objeto->estatusLyf = 'Vencido';
                $objeto->save();
            }
        }
    }

    // Método para generar el folio de Lost & Found basado en la unidad
    private function generarFolioLyF($unidadId)
    {
        // Depurar unidadId

        // Obtener el nombre o inicial de la unidad para personalizar el folio
        $unidad = DB::table('unidad')->where('idUnidad', $unidadId)->first();

        if (!$unidad) {
            return null;
        }

        $prefix = 'A' . substr(now()->year, -2); // Prefijo del folio con 'A' y los últimos 2 dígitos del año

        // Buscar el último objeto Lost & Found creado en esa unidad
        $lastLostAndFound = ModuloLostAndFound::whereHas('habitacionlugar.area', function ($query) use ($unidadId) {
            $query->where('unidad_idUnidad', $unidadId);
        })->orderBy('idmoduloLyf', 'desc')->first();

        // Si se encuentra un objeto previo, incrementamos el folio
        if ($lastLostAndFound) {
            $lastFolio = (int) substr($lastLostAndFound->folioLyf, strlen($prefix));
            return $prefix . str_pad($lastFolio + 1, 5, '0', STR_PAD_LEFT);
        } else {
            return $prefix . '00001';
        }
    }

    // Función para calcular la fecha de vencimiento basada en el valor estimado del objeto
    private function calcularFechaVencimiento($valorObjetoLyf, $fEntradaObjetoLyf)
    {
        $fechaEntrada = new \DateTime($fEntradaObjetoLyf);

        switch ($valorObjetoLyf) {
            case 0:
                $fechaEntrada->modify('+12 months');
                break;
            case 1:
                $fechaEntrada->modify('+6 months');
                break;
            case 2:
                $fechaEntrada->modify('+3 months');
                break;
            case 3:
                $fechaEntrada->modify('+7 days');
                break;
            case 4:
                $fechaEntrada->modify('+1 day');
                break;
            default:
                throw new \Exception("Valor estimado no válido");
        }

        return $fechaEntrada->format('Y-m-d');
    }

    // Mostrar la vista de actualización de objeto perdido
    public function actualizarObjeto($idModuloLyF)
    {
        $objeto = ModuloLostAndFound::findOrFail($idModuloLyF);
        return view('lost-found.actualizarObjeto', compact('objeto'));
    }

    // Procesar la actualización del objeto
    public function actualizarObjetoStore(Request $request)
    {
        // Registrar los datos recibidos del formulario en los logs

        // Validación de los campos del formulario
        try {
            $request->validate([
                'idmodulolyf' => 'required|exists:modulolostandfound,idmoduloLyf',
                'entregadoPorLyf' => 'required|string',
                'destinatarioLyf' => 'required|string',
                'evidenciaLyf' => 'nullable|mimes:jpg,jpeg,png,pdf|max:2048', // Permitir imágenes y PDF
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return back()->withErrors($e->errors());
        }

        // Recuperar el objeto a actualizar
        try {
            $objeto = ModuloLostAndFound::findOrFail($request->input('idmodulolyf'));
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'No se pudo encontrar el objeto.']);
        }

        // Subir la evidencia si existe
        if ($request->hasFile('evidenciaLyf')) {
            // Asegurarse de que la carpeta existe
            if (!Storage::exists('evidencias')) {
                Storage::makeDirectory('evidencias'); // Crea la carpeta si no existe
            }

            // Obtener el nombre de la unidad para personalizar el nombre del archivo
            $unidad = DB::table('unidad')->where('idUnidad', $objeto->habitacionlugar->area->unidad_idUnidad)->first();
            $unidadInicial = substr($unidad->nombreUnidad, 0, 3); // Tomar las tres primeras letras del nombre de la unidad

            // Generar el nombre del archivo personalizado
            $folio = $objeto->folioLyf;
            $extension = $request->file('evidenciaLyf')->getClientOriginalExtension();
            $evidenciaNombre = 'LyF_evidencias_' . $unidadInicial . '_' . $folio . '.' . $extension;

            // Guardar el archivo con el nombre personalizado en la carpeta '/evidencias'
            $request->file('evidenciaLyf')->storeAs('/evidencias', 'LyF_evidencias_' . $unidadInicial . '_' . $folio . '.' . $extension);

            // Actualiza el nombre que se guarda en la base de datos
            $objeto->evidenciaLyf = $evidenciaNombre;

        }

        // Actualizar los datos del objeto
        $objeto->entregadoPorLyf = $request->input('entregadoPorLyf');
        $objeto->destinatarioLyf = $request->input('destinatarioLyf');
        $objeto->estatusLyf = 'Completado';
        $objeto->fSalidaObjetoLyf = now();

        // Registrar los datos antes de guardarlos

        try {
            // Guardar el objeto actualizado
            $objeto->save();
        } catch (\Exception $e) {
        }

        return redirect()->route('lost-found.index')->with('message', 'Objeto actualizado correctamente.');
    }

    // Método para generar el PDF
    private function generarPdf($objeto)
    {
        $pdf = FacadePdf::loadView('pdf.lyf', ['objeto' => $objeto]);
        $filename = 'LyF_acuse_' . $objeto->folioLyf . '.pdf';

        // Guardar el archivo PDF en el almacenamiento local
/*         Storage::put('pdfs/' . $filename, $pdf->output()); */

    }

    public function downloadPdf($id)
    {
        // Obtener el objeto Lost & Found por su ID
        $objeto = ModuloLostAndFound::findOrFail($id);

        // Generar el PDF
        $pdf = FacadePdf::loadView('pdf.lyf', ['objeto' => $objeto]);

        // Nombre del archivo PDF
        $filename = 'LyF_acuse_' . $objeto->folioLyf . '.pdf';

        // Descargar el archivo PDF
        return $pdf->download($filename);
    }


    // Lógica para mostrar la evidencia, probablemente devolver un archivo o mostrar una vista
    public function mostrarEvidencia($id)
    {
        $objeto = ModuloLostAndFound::findOrFail($id);

        if ($objeto->evidenciaLyf && Storage::exists($objeto->evidenciaLyf)) {
            return response()->file(storage_path('app/' . $objeto->evidenciaLyf));
        }

        return response()->json(['error' => 'Archivo de evidencia no encontrado'], 404);
    }


    private function getColorEstatus($estatus)
    {
        switch ($estatus) {
            case 'Pendiente':
                return 'pendiente';
            case 'Completado':
                return 'completado';
            case 'Vencido':
                return 'retrasado';  // Mapeamos 'Vencido' a 'retrasado'
            default:
                return 'desconocido';
        }
    }

    public function consultarEstadisticas(Request $request)
    {
        $nombreUnidad = session('nombreUnidad', '');
        $fechaInicio = $request->input('fechaInicio', date('Y-m-01'));
        $fechaFin = $request->input('fechaFin', date('Y-m-t'));
        $estatusSeleccionado = $request->input('estatus', '');

        // Validar que la unidad esté en la sesión
        if (empty($nombreUnidad)) {
            return redirect()->route('login')->withErrors('No se ha encontrado una unidad válida en la sesión.');
        }

        $habitaciones = HabitacionLugar::all();

        // Consulta para obtener estadísticas basadas en filtros
        $stats = ModuloLostAndFound::with('habitacionlugar')
            ->whereBetween('fEntradaObjetoLyf', [$fechaInicio, $fechaFin])
            ->whereHas('habitacionlugar.area.unidad', function ($query) use ($nombreUnidad) {
                $query->where('nombreUnidad', $nombreUnidad);
            })
            ->when($estatusSeleccionado, function ($query) use ($estatusSeleccionado) {
                return $query->where('estatusLyf', $estatusSeleccionado);
            })
            ->get();

        // Calcular estadísticas generales
        $estadisticas = $this->calcularEstadisticas($stats);

        return view('lost-found.estadisticas', compact('stats', 'estadisticas', 'fechaInicio', 'fechaFin', 'habitaciones', 'estatusSeleccionado'));
    }


    private function calcularEstadisticas($stats)
    {
        $pendientes = $stats->where('estatusLyf', 'Pendiente')->count();
        $completados = $stats->where('estatusLyf', 'Completado')->count();
        $vencidos = $stats->where('estatusLyf', 'Vencido')->count();
        $totalRegistros = $stats->count();
        $porcentajeRecuperados = $totalRegistros > 0 ? ($completados / $totalRegistros) * 100 : 0;

        return [
            'totalRegistros' => $totalRegistros,
            'pendientes' => $pendientes,
            'completados' => $completados,
            'vencidos' => $vencidos,
            'porcentajeRecuperados' => $porcentajeRecuperados,
        ];
    }

    public function exportExcel(Request $request)
    {
        $nombreUnidad = session('nombreUnidad', '');
        $fechaInicio = $request->input('fechaInicio', date('Y-m-01'));
        $fechaFin = $request->input('fechaFin', date('Y-m-t'));
        $estatusSeleccionado = $request->input('estatus', '');

        // Validar que la unidad esté en la sesión
        if (empty($nombreUnidad)) {
            return redirect()->route('login')->withErrors('No se ha encontrado una unidad válida en la sesión.');
        }

        // Filtrar los datos para exportar a Excel considerando la unidad de negocio seleccionada y los filtros de fechas y estatus
        $stats = ModuloLostAndFound::with('habitacionlugar')
            ->whereBetween('fEntradaObjetoLyf', [$fechaInicio, (new \DateTime($fechaFin))->setTime(23, 59, 59)->format('Y-m-d H:i:s')])
            ->whereHas('habitacionlugar.area.unidad', function ($query) use ($nombreUnidad) {
                $query->where('nombreUnidad', $nombreUnidad);
            })
            ->when($estatusSeleccionado, function ($query) use ($estatusSeleccionado) {
                return $query->where('estatusLyf', $estatusSeleccionado);
            })
            ->get();

        // Calcular la información general
        $totalRegistros = $stats->count();
        $totalCompletados = $stats->where('estatusLyf', 'Completado')->count();
        $totalVencidos = $stats->where('estatusLyf', 'Vencido')->count();
        $porcentajeRecuperados = $totalRegistros > 0 ? ($totalCompletados / $totalRegistros) * 100 : 0;

        // Crear un archivo de Excel
        $spreadsheet = new Spreadsheet();
        $sheet = $spreadsheet->getActiveSheet();

        // Agregar la información general
        $sheet->setCellValue('A1', 'Información General');
        $sheet->setCellValue('A2', 'Cantidad de Objetos Registrados:');
        $sheet->setCellValue('B2', $totalRegistros);
        $sheet->setCellValue('A3', 'Objetos Completados:');
        $sheet->setCellValue('B3', $totalCompletados);
        $sheet->setCellValue('A4', 'Objetos Vencidos:');
        $sheet->setCellValue('B4', $totalVencidos);
        $sheet->setCellValue('A5', 'Porcentaje de Objetos Entregados:');
        $sheet->setCellValue('B5', number_format($porcentajeRecuperados, 2) . '%');

        // Agregar un espacio antes de la tabla de resultados
        $startRow = 7;
        $sheet->setCellValue('A' . $startRow, 'Tabla de Resultados');
        $startRow++;

        // Agregar la tabla de resultados con encabezados correctos
        $sheet->setCellValue('A' . $startRow, 'Folio');
        $sheet->setCellValue('B' . $startRow, 'Habitación / Lugar');
        $sheet->setCellValue('C' . $startRow, 'Información Objeto(s)');
        $sheet->setCellValue('D' . $startRow, 'Estatus');
        $sheet->setCellValue('E' . $startRow, 'Fecha Entrada');
        $sheet->setCellValue('F' . $startRow, 'Fecha Salida');
        $sheet->setCellValue('G' . $startRow, 'Anfitrión');
        $startRow++;

        // Llenar la tabla con los datos de los resultados
        foreach ($stats as $stat) {
            $sheet->setCellValue('A' . $startRow, $stat->folioLyf ?? 'N/A');
            $sheet->setCellValue('B' . $startRow, $stat->habitacionlugar->nombreHL ?? 'N/A');
            $sheet->setCellValue('C' . $startRow, $stat->nombreObjetoLyf ?? 'N/A');
            $sheet->setCellValue('D' . $startRow, $stat->estatusLyf ?? 'N/A');
            $sheet->setCellValue('E' . $startRow, $stat->fEntradaObjetoLyf ? \Carbon\Carbon::parse($stat->fEntradaObjetoLyf)->format('d/m/Y') : 'N/A');
            $sheet->setCellValue('F' . $startRow, $stat->fSalidaObjetoLyf ? \Carbon\Carbon::parse($stat->fSalidaObjetoLyf)->format('d/m/Y') : 'N/A');
            $sheet->setCellValue('G' . $startRow, $stat->nombreAnfitrionLyf ?? 'N/A');
            $startRow++;
        }

        // Asignar nombre personalizado al archivo (con sanitización)
        $unidadInicial = substr($nombreUnidad, 0, 3);
        $fileName = 'LyF_reporte_' . preg_replace('/[^A-Za-z0-9_]/', '_', $unidadInicial) . '_' . now()->format('Ymd_His') . '.xlsx';

        try {
            // Crear el writer y enviar el archivo
            $writer = new Xlsx($spreadsheet);
            ob_clean(); // Limpiar buffer existente

            return response()->streamDownload(
                function () use ($writer) {
                    $writer->save('php://output');
                },
                $fileName,
                [
                    'Content-Type' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                ]
            );
        } catch (\Exception $e) {
            return back()->with('error', 'Error al generar el Excel: ' . $e->getMessage());
        }
    }

    public function exportPDF(Request $request)
    {
        // Aumentar límites de memoria y tiempo para reportes grandes
        ini_set('memory_limit', '512M');
        ini_set('max_execution_time', 300);

        // Obtener filtros de la solicitud
        $nombreUnidad = session('nombreUnidad', '');
        $fechaInicio = $request->input('fechaInicio', date('Y-m-01'));
        $fechaFin = $request->input('fechaFin', date('Y-m-t'));
        $estatusSeleccionado = $request->input('estatus', '');

        if (empty($nombreUnidad)) {
            return redirect()->route('login')->withErrors('No se ha encontrado una unidad válida en la sesión.');
        }

        // Aplicar filtros a la consulta
        $stats = ModuloLostAndFound::with('habitacionlugar')
            ->whereBetween('fEntradaObjetoLyf', [$fechaInicio, (new \DateTime($fechaFin))->setTime(23, 59, 59)->format('Y-m-d H:i:s')])
            ->whereHas('habitacionlugar.area.unidad', function ($query) use ($nombreUnidad) {
                $query->where('nombreUnidad', $nombreUnidad);
            })
            ->when($estatusSeleccionado, function ($query) use ($estatusSeleccionado) {
                return $query->where('estatusLyf', $estatusSeleccionado);
            })
            ->get();

        $totalRegistros = $stats->count();
        $totalCompletados = $stats->where('estatusLyf', 'Completado')->count();
        $totalVencidos = $stats->where('estatusLyf', 'Vencido')->count();
        $porcentajeRecuperados = $totalRegistros > 0 ? ($totalCompletados / $totalRegistros) * 100 : 0;

        // Obtener la fecha actual para el reporte
        $fechaReporte = now()->format('Y-m-d');

        // Generar el PDF
        $pdf = FacadePdf::loadView('pdf.reportelyf', [
            'stats' => $stats,
            'nombreUnidad' => $nombreUnidad,
            'totalRegistros' => $totalRegistros,
            'totalCompletados' => $totalCompletados,
            'totalVencidos' => $totalVencidos,
            'porcentajeRecuperados' => $porcentajeRecuperados,
            'fechaInicio' => $fechaInicio,
            'fechaFin' => $fechaFin,
            'fechaReporte' => $fechaReporte,
        ]);

        // Nombre del archivo PDF
        $fileName = 'LyF_reporte_' . substr($nombreUnidad, 0, 3) . '_' . now()->format('Ymd_His') . '.pdf';

        // Descargar el PDF
        return $pdf->download($fileName);
    }



}
