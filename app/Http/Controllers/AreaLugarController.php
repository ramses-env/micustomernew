<?php

namespace App\Http\Controllers;

use App\Models\Area;
use App\Models\HabitacionLugar;
use App\Models\ModuloGlitch;
use App\Models\ModuloLostAndFound;
use App\Models\ModuloMantenimiento;
use App\Models\ModuloTi;
use App\Models\ModuloTicket;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Session;

class AreaLugarController extends Controller
{

    public function index(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $accion = $request->get('accion', 'crear');
        $idArea = $request->get('idArea');
        $idHL = $request->get('idHL');
        
        // Obtener las áreas y lugares, con la posibilidad de filtrar por el término de búsqueda
        $searchTerm = $request->get('searchTermAreaLugar', ''); // Obtener el término de búsqueda
    
        // Consultar las áreas de acuerdo con el término de búsqueda
        $areasQuery = Area::where('unidad_idUnidad', $unidadId);
        if ($searchTerm) {
            $areasQuery->where('nombreArea', 'like', '%' . $searchTerm . '%');
        }
        $areas = $areasQuery->get();
    
        // Consultar los lugares/habitaciones de acuerdo con el término de búsqueda
        $lugaresQuery = HabitacionLugar::with('area')->whereHas('area', callback: fn($query) => $query->where('unidad_idUnidad', $unidadId));
        
        if ($searchTerm) {
            $searchTerm = '%' . addcslashes($searchTerm, '%_\\') . '%'; // Sanitizar para LIKE
            $lugaresQuery->where(function($query) use ($searchTerm) {
                $query->where('nombreHL', 'like', $searchTerm)
                      ->orWhereHas('area', fn($q) => $q->where('nombreArea', 'like', $searchTerm));
            });
        }

        $lugares = $lugaresQuery->get();   
    
        $nombreArea = '';
        $nombreHL = '';
        $areas_idAreas = '';
    
        if ($accion === 'editarArea' && $idArea) {
            $area = Area::find($idArea);
            $nombreArea = $area->nombreArea ?? '';
        }
    
        if ($accion === 'editarHL' && $idHL) {
            $habitacion = HabitacionLugar::find($idHL);
            $nombreHL = $habitacion->nombreHL ?? '';
            $areas_idAreas = $habitacion->areas_idAreas ?? '';
        }
    
        return view('Administrador.AreaLugar.index', compact('accion', 'areas', 'lugares', 'nombreArea', 'nombreHL', 'areas_idAreas', 'idArea', 'idHL'));
    }
    

    public function storeArea(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

        $request->validate(['nombreArea' => 'required|string|max:255']);

        Area::create(['nombreArea' => $request->nombreArea, 'unidad_idUnidad' => $unidadId]);

        Session::flash('mensaje', '¡Área registrada correctamente!');
        return redirect()->route('AreaLugar.gestionar');
    }

    public function storeHL(Request $request)
    {
        $request->validate(['nombreHL' => 'required|string|max:255', 'area' => 'required|integer']);

        HabitacionLugar::create(['nombreHL' => $request->nombreHL, 'areas_idAreas' => $request->area]);

        Session::flash('mensaje', '¡Habitación/Lugar registrado correctamente!');
        return redirect()->route('AreaLugar.gestionar');
    }

    public function editArea($idArea)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $area = Area::where('unidad_idUnidad', $unidadId)->findOrFail($idArea);

        return view('Administrador.AreaLugar.index', [
            'accion' => 'editarArea',
            'idArea' => $idArea,
            'nombreArea' => $area->nombreArea,
            'areas' => Area::where('unidad_idUnidad', $unidadId)->get(),
            'lugares' => HabitacionLugar::with('area')->whereHas('area', fn($query) => $query->where('unidad_idUnidad', $unidadId))->get()
        ]);
    }

    public function updateArea(Request $request, $idArea)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

        $request->validate(['nombreArea' => 'required|string|max:255']);

        $area = Area::where('unidad_idUnidad', $unidadId)->findOrFail($idArea);
        $area->nombreArea = $request->nombreArea;
        $area->save();

        Session::flash('mensaje', '¡Área actualizada correctamente!');
        return redirect()->route('AreaLugar.gestionar');
    }
    public function confirmDeleteArea($idArea)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $area = Area::where('idAreas', $idArea)->where('unidad_idUnidad', $unidadId)->firstOrFail();
        $accion = 'eliminarArea';
        $areas = Area::where('unidad_idUnidad', $unidadId)->get(); // Añadir esta línea
        $lugares = HabitacionLugar::with('area')->whereHas('area', fn($query) => $query->where('unidad_idUnidad', $unidadId))->get();
    
        return view('Administrador.AreaLugar.index', compact('area', 'accion', 'areas', 'lugares'));
    }
    
    public function confirmDeleteHL($idHL)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $lugar = HabitacionLugar::where('idHL', $idHL)->whereHas('area', fn($query) => $query->where('unidad_idUnidad', $unidadId))->firstOrFail();
        $accion = 'eliminarHL';
        $areas = Area::where('unidad_idUnidad', $unidadId)->get(); // Añadir esta línea
        $lugares = HabitacionLugar::with('area')->whereHas('area', fn($query) => $query->where('unidad_idUnidad', $unidadId))->get();
    
        return view('Administrador.AreaLugar.index', compact('lugar', 'accion', 'areas', 'lugares'));
    }    

    public function editHL($idHL)
    {
        $habitacion = HabitacionLugar::findOrFail($idHL);
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

        return view('Administrador.AreaLugar.index', [
            'accion' => 'editarHL',
            'idHL' => $idHL,
            'nombreHL' => $habitacion->nombreHL,
            'areas_idAreas' => $habitacion->areas_idAreas,
            'areas' => Area::where('unidad_idUnidad', $unidadId)->get(),
            'lugares' => HabitacionLugar::with('area')->whereHas('area', fn($query) => $query->where('unidad_idUnidad', $unidadId))->get()
        ]);
    }

    public function updateHL(Request $request, $idHL)
    {
        $request->validate(['nombreHL' => 'required|string|max:45']);

        $habitacion = HabitacionLugar::findOrFail($idHL);
        $habitacion->nombreHL = $request->nombreHL;
        $habitacion->save();

        Session::flash('mensaje', '¡Habitación/Lugar actualizado correctamente!');
        return redirect()->route('AreaLugar.gestionar');
    }

    public function destroyHL($idHL)
    {
        $habitacion = HabitacionLugar::find($idHL);
        $habitacion->delete();

        Session::flash('mensaje', '¡Habitación/Lugar eliminado correctamente!');
        return redirect()->route('AreaLugar.gestionar');
    }


    public function validarRelacionArea($idArea)
{
    try {
        $tieneRelacion = HabitacionLugar::where('areas_idAreas', $idArea)->exists();

        if ($tieneRelacion) {
            return response()->json([
                'success' => false,
                'message' => 'No se puede eliminar el área porque tiene lugares asociados.<br><br> Consulte con el encargado del sistema.'
            ], 200);
        }

        return response()->json([
            'success' => true,
            'message' => 'El área no tiene lugares asociados. Puede proceder a eliminar.'
        ], 200);

    } catch (\Exception $e) {
        return response()->json([
            'success' => false,
            'message' => 'Hubo un error al intentar validar el área. Inténtelo de nuevo.'
        ], 500);
    }
}

public function destroyArea(Request $request, $idArea)
{
    try {
        $area = Area::findOrFail($idArea);

        // Procede con la eliminación
        $area->delete();
        Session::flash('mensaje', '¡Área eliminada correctamente!');
       return redirect()->route('AreaLugar.gestionar');

    } catch (\Exception $e) {
        Session::flash('mensaje', 'Hubo un error al intentar eliminar el área. Inténtelo de nuevo.');
        return redirect()->route('AreaLugar.gestionar');
    }
}


public function validarRelacionHL($idHL)
{
    try {
        // Validar si no existen tickets asociados a la habitación/lugar
        $ticketExist = ModuloTicket::where('habitacionLugar_idHL', $idHL)->exists();
        $manttoExist = ModuloMantenimiento::where('habitacionLugar_idHL', $idHL)->exists();
        $techExist = ModuloTi::where('habitacionLugar_idHL', $idHL)->exists();
        $lostExist = ModuloLostAndFound::where('habitacionLugar_idHL', $idHL)->exists();
        $glitchExist = ModuloGlitch::where('habitacionLugar_idHL', $idHL)->exists();
        if ($ticketExist || $manttoExist || $techExist || $lostExist || $glitchExist) {
            return response()->json([
                'success' => false,
                'message' => 'No se puede eliminar la habitación/lugar porque tiene tickets asociados.<br><br> Consulte con el encargado del sistema.'
            ], 200);
        }

        return response()->json([
            'success' => true,
            'message' => 'La habitación/lugar no tiene tickets asociados. Puede proceder a eliminar.'
        ], 200);

    } catch (\Exception $e) {
        return response()->json([
            'success' => false,
            'message' => 'Hubo un error al intentar validar la habitación/lugar. Inténtelo de nuevo.'
        ], 500);
    }
}
}


