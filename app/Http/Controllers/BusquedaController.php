<?php

namespace App\Http\Controllers;

use App\Helpers\CheckUnitiesAvaibles;
use App\Models\Departamento;
use App\Models\HabitacionLugar;
use App\Models\Etiqueta;
use App\Models\DepartamentoTicket;
use App\Models\DepartamentoGeneral;
use App\Models\Usuario;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class BusquedaController extends Controller
{

    // Buscar habitaciones por unidad y área de "Habitación"
    public function buscarHabitaciones(Request $request)
    {
        try {
            $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
            if (!$unidadId) {
                return response()->json(['error' => 'Unidad no encontrada'], 404);
            }

            $search = $request->input('search', '');
            $habitaciones = HabitacionLugar::whereHas('area', function ($query) use ($unidadId) {
                $query->where('unidad_idUnidad', $unidadId)
                    ->where('nombreArea', 'Habitacion');
            })->where('nombreHL', 'like', '%' . $search . '%')
                ->select('idHL as id', DB::raw("CONCAT('Habitación ', nombreHL) as text"))
                ->get();

            return response()->json($habitaciones);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error interno del servidor'], 500);
        }
    }


    // Buscar etiquetas por unidad y origen
    public function buscarEtiquetas(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $search = $request->input('search', '');
        $source = $request->input('source', '');
        $nombreDepartamento = $request->input('departamento');
        $query = Etiqueta::whereHas('departamentoTicket.departamento', function ($query) use ($unidadId) {
            $query->where('unidad_idUnidad', $unidadId);
        })->where('nombreEtiqueta', 'like', '%' . $search . '%');

        $query->where('categoriaEtiqueta', 'Huésped')->
        when(!empty($nombreDepartamento), function ($query) use ($nombreDepartamento) {
            $query->whereHas('departamentoTicket.departamento', function ($query) use ($nombreDepartamento) {
                $query->where('nombre_departamento', $nombreDepartamento);
            });
        });
        whereHas('departamentoTicket.departamento', function ($query) {
            $query->where('nombre_departamento', '!=', 'Mantenimiento')
                  ->where('nombre_departamento', '!=', 'Tecnología');
        });
      

        // Obtener las etiquetas con el nombre del departamento correspondiente
        $etiquetas = $query->select(
            'etiqueta.idEtiqueta as id',
            'etiqueta.nombreEtiqueta as text',
            'departamentos.nombre_departamento as departamento'
        )->join('departamentoticket', 'etiqueta.departamentoTicket_idDepartamento', '=', 'departamentoticket.idDepartamentoTicket')
            ->join('departamentos', 'departamentoticket.departamento_idDepartamento', '=', 'departamentos.id_departamento')
            ->get();

        return response()->json($etiquetas);
    }

    // Buscar etiquetas por unidad y origen
    public function buscarEtiquetasHuesped(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $search = $request->input('search', '');
        $nombreDepartamento = $request->input('departamentoTicket');
        $query = Etiqueta::whereHas('departamentoTicket.departamento', function ($query) use ($unidadId) {
            $query->where('unidad_idUnidad', $unidadId);
        })->where('nombreEtiqueta', 'like', '%' . $search . '%');

        $query->where('categoriaEtiqueta', 'Huésped')
        ->when(!empty($nombreDepartamento), function ($query) use ($nombreDepartamento) {
            $query->whereHas('departamentoTicket.departamento', function ($query) use ($nombreDepartamento) {
                $query->where('nombre_departamento', $nombreDepartamento);
            });
        }, function ($query) {
            $query->whereHas('departamentoTicket.departamento', function ($query) {
                $query->where('nombre_departamento', '!=', 'Mantenimiento')
                    ->where('nombre_departamento', '!=', 'Tecnología');
            });
        });

        // Obtener las etiquetas con el nombre del departamento correspondiente
        $etiquetas = $query->select(
            'etiqueta.idEtiqueta as id',
            'etiqueta.nombreEtiqueta as text',
            'departamentos.nombre_departamento as departamento'
        )->join('departamentoticket', 'etiqueta.departamentoTicket_idDepartamento', '=', 'departamentoticket.idDepartamentoTicket')
            ->join('departamentos', 'departamentoticket.departamento_idDepartamento', '=', 'departamentos.id_departamento')
            ->get();

        return response()->json($etiquetas);
    }

    


    // Buscar areas por unidad
    public function buscarAreas(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $search = $request->input('search', '');

        $areas = \App\Models\Area::where('unidad_idUnidad', $unidadId)
            ->where('nombreArea', 'like', '%' . $search . '%')
            ->select('idAreas as id', 'nombreArea as text')
            ->get();

        return response()->json($areas);
    }

    // Buscar lugares
    public function buscarLugares(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $search = $request->input('search', '');
        $areaId = $request->input('area_id', null);

        $lugares = HabitacionLugar::whereHas('area', function ($query) use ($unidadId) {
            $query->where('unidad_idUnidad', $unidadId);
        })->where(function ($query) use ($search) {
            $query->where('nombreHL', 'like', '%' . $search . '%')
                ->orWhereHas('area', function ($query) use ($search) {
                    $query->where('nombreArea', 'like', '%' . $search . '%');
                });
        });

        if ($areaId) {
            $lugares->where('areas_idAreas', $areaId);
        }

        $lugares = $lugares->get();

        $lugares = $lugares->map(function ($lugar) {
            return [
                'id' => $lugar->idHL,
                'text' => $lugar->area->nombreArea . ' - ' . $lugar->nombreHL,
            ];
        });

        return response()->json($lugares);
    }

    // Buscar departamentos por unidad
    public function buscarDepartamentos(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $search = $request->input('search', '');

        $departamentos = DB::table('departamentos')
            ->where('unidad_idUnidad', $unidadId)
            ->where('nombre_departamento', 'like', '%' . $search . '%')
            ->select('id_departamento as id', 'nombre_departamento as text')
            ->get();

        return response()->json($departamentos);
    }


    public function buscarAnfitriones(Request $request)
    {
        // Capturamos los valores de entrada

        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $search = $request->input('search', '');
        $nombreDepartamento = $request->input('departamento', '');
        $rol = session('rol');
        $user = Auth::user();
        // Cargar relaciones manualmente
        $departamentoGeneral = $user->departamentoGeneral;
        $departamento = $departamentoGeneral ? $departamentoGeneral->departamento : null;
        $nombreDepartamentoLowCase = strtolower(trim($departamento->nombre_departamento ?? ''));
        if (empty($nombreDepartamentoLowCase)) {
            return response()->json([]); // Retornar vacío si el nombre del departamento no está disponible
        }
        $unidadesDisponibles = CheckUnitiesAvaibles::checkUnities($user->idUsuario);
        // TODO: MODIFICAR LOGICA CUANDO SE CREE LO DE MAS DE UNA PROPIEDAD POR USUARIO
        if ($rol === 'Master' && $nombreDepartamento === 'Servicio Imperial' ||
            ($rol === 'Control' && $nombreDepartamentoLowCase === 'servicio imperial' && in_array($unidadId, $unidadesDisponibles )) && $nombreDepartamento === 'Servicio Imperial' || $nombreDepartamentoLowCase === 'tecnología' && in_array($unidadId, $unidadesDisponibles) && $nombreDepartamento === 'Tecnología') {
            $query = Usuario::query()
                ->join('departamentogeneral as dg', 'usuario.departamentoGeneral_idDepartamentoGeneral', '=', 'dg.idDepartamentoGeneral')
                ->join('departamentos as d', 'dg.departamento_idDepartamento', '=', 'd.id_departamento')
                ->join('unidad as un', 'd.unidad_idUnidad', '=', 'un.idUnidad')
                ->whereIn('un.idUnidad', $unidadesDisponibles )// Agrupa la condición de unidad
                ->where('d.nombre_departamento', $nombreDepartamento); // Filtro por departamento    
        } else {
            // Construir la consulta
            $query = Usuario::query()
                ->join('departamentogeneral as dg', 'usuario.departamentoGeneral_idDepartamentoGeneral', '=', 'dg.idDepartamentoGeneral')
                ->join('departamentos as d', 'dg.departamento_idDepartamento', '=', 'd.id_departamento')
                ->join('unidad as un', 'd.unidad_idUnidad', '=', 'un.idUnidad')
                ->where('un.idUnidad', $unidadId)
                ->where('d.nombre_departamento', $nombreDepartamento);
        }

        // Agregar filtro de búsqueda por nombre si se proporciona
        if (!empty($search)) {
            $query->where(DB::raw("CONCAT(usuario.nombreUsuario, ' ', usuario.apPaternoUsuario, ' ', usuario.apMaternoUsuario)"), 'like', '%' . $search . '%');
        }

        // Seleccionar y obtener resultados, en caso de que un campo del nombre esta NULL, se reemplaza por un string vacío
        $anfitriones = $query->select(
            'usuario.idUsuario',
            DB::raw("CONCAT(
            COALESCE(usuario.nombreUsuario, ''), ' ',
            COALESCE(usuario.apPaternoUsuario, ''), ' ',
            COALESCE(usuario.apMaternoUsuario, '')
        ) AS nombreCompleto")
        )->get();

        return response()->json($anfitriones);
    }

    public function busquedaEtiquetasEstadisticas(Request $request)
    {
        $departamentoTicketNombre = $request->input('departamentoTicket');
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $search = $request->input('search', '');
        // $departamentoTicket = DepartamentoTicket::find($departamentoTicketNombre);
        // $departamentoID = $departamentoTicket->departamento->id_departamento; 
        $query = Etiqueta::whereHas('departamentoTicket.departamento', function ($query) use ($unidadId, $departamentoTicketNombre) {
            $query->where('unidad_idUnidad', $unidadId);
            if ($departamentoTicketNombre != null) {
                $query->where('nombre_departamento', $departamentoTicketNombre);
            }
        })->where('nombreEtiqueta', 'like', '%' . $search . '%');

        $etiquetas = $query->select('idEtiqueta as id', 'nombreEtiqueta as text')->get();

        return response()->json($etiquetas);
    }

    // Buscar departamentos generales por unidad
    public function buscarDepartamentosGeneral(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $search = $request->input('search', '');

        $departamentos = DepartamentoGeneral::join('departamentos', 'departamentogeneral.departamento_idDepartamento', '=', 'departamentos.id_departamento')
            ->where('departamentos.unidad_idUnidad', $unidadId)
            ->where('departamentos.nombre_departamento', 'like', '%' . $search . '%')
            ->select('departamentogeneral.idDepartamentoGeneral as id', 'departamentos.nombre_departamento as text')
            ->get();

        return response()->json($departamentos);
    }

    public function buscarDepartamentoTickets(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $search = $request->input('search', '');
        $exclude = $request->input('exclude');

        // Asegúrate de usar el nombre correcto de la columna de la clave foránea
        $departamentosTickets = DepartamentoTicket::join('departamentos', 'departamentoticket.departamento_idDepartamento', '=', 'departamentos.id_departamento')
            ->where('departamentos.unidad_idUnidad', $unidadId)
            ->when(!empty($exclude), function ($query) use ($exclude){
                $array = explode(",", $exclude);
                $query->whereNotIn('departamentos.nombre_departamento', $array);
            })
            ->where('departamentos.nombre_departamento', 'like', '%' . $search . '%')
            ->select('departamentoticket.idDepartamentoTicket as id', 'departamentos.nombre_departamento as text')
            ->get();

        return response()->json($departamentosTickets);
    }


    public function buscarEtiquetasTecnologia(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $search = $request->input('search', '');

        // Consulta las etiquetas asociadas al departamento de "Tecnología" o "Tecnologías de la Información"
        $etiquetas = Etiqueta::whereHas('departamentoTicket.departamento', function ($query) use ($unidadId) {
            $query->where('departamentos.unidad_idUnidad', $unidadId)
                ->where('departamentos.nombre_departamento', 'Tecnología');
        })
            ->where('categoriaEtiqueta', 'Anfitrión') // Agrega el filtro para la categoría
            ->where('nombreEtiqueta', 'like', '%' . $search . '%')
            ->select('idEtiqueta as id', 'nombreEtiqueta as text')
            ->get();

        return response()->json($etiquetas);
    }

    public function buscarEtiquetasMantenimiento(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $search = $request->input('search', '');

        // Consulta las etiquetas asociadas al departamento de "Mantenimiento" 
        $etiquetas = Etiqueta::whereHas('departamentoTicket.departamento', function ($query) use ($unidadId) {
            $query->where('departamentos.unidad_idUnidad', $unidadId)
                ->where('departamentos.nombre_departamento', 'Mantenimiento');
        })
            ->where('categoriaEtiqueta', 'Anfitrión') // Agrega el filtro para la categoría
            ->where('nombreEtiqueta', 'like', '%' . $search . '%')
            ->select('idEtiqueta as id', 'nombreEtiqueta as text')
            ->get();

        return response()->json($etiquetas);
    }
}
