<?php

namespace App\Http\Controllers;

use App\Models\Etiqueta;
use App\Models\DepartamentoTicket;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\Log;

class EtiquetaController extends Controller
{

    public function index(Request $request)
{
    $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

    // Obtener todos los departamentos relacionados con la unidad
    $departamentos = DepartamentoTicket::with('departamento')
        ->whereHas('departamento', function ($query) use ($unidadId) {
            $query->where('unidad_idUnidad', $unidadId);
        })
        ->get();

    // Crear la consulta base de las etiquetas
    $etiquetasQuery = Etiqueta::with('departamentoTicket.departamento')
        ->whereHas('departamentoTicket.departamento', function ($query) use ($unidadId) {
            $query->where('unidad_idUnidad', $unidadId);
        });

    // Si hay un término de búsqueda, filtrar los resultados por cualquiera de los campos
    if ($searchTerm = $request->get('searchTerm')) {
        // Buscamos en el nombre de la etiqueta, categoría, tiempo y departamento
        $etiquetasQuery->where(function ($query) use ($searchTerm) {
            $query->where('nombreEtiqueta', 'like', '%' . $searchTerm . '%')
                  ->orWhere('categoriaEtiqueta', 'like', '%' . $searchTerm . '%')
                  ->orWhere('tiempoEtiqueta', 'like', '%' . $searchTerm . '%')
                  ->orWhereHas('departamentoTicket', function ($subQuery) use ($searchTerm) {
                      $subQuery->whereHas('departamento', function ($subSubQuery) use ($searchTerm) {
                          $subSubQuery->where('nombre_departamento', 'like', '%' . $searchTerm . '%');
                      });
                  });
        });
    }

    // Obtener las etiquetas con los filtros aplicados
    $etiquetas = $etiquetasQuery->orderBy('idEtiqueta', 'ASC')->get();

    $accion = 'crear';
    $departamentoSeleccionado = null; // Define como null cuando se esté creando

    return view('Administrador.Etiquetas.index', compact('etiquetas', 'departamentos', 'accion', 'departamentoSeleccionado'));
}

    

public function create()
{
    $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
    $accion = 'crear';

    // Obtener los departamentos disponibles para la unidad
    $departamentos = DepartamentoTicket::where('unidad_idUnidad', $unidadId)->get();

    // Cargar todas las etiquetas para mostrarlas en la vista
    $etiquetas = Etiqueta::with('departamentoTicket')
        ->whereHas('departamentoTicket', fn($query) => $query->where('unidad_idUnidad', $unidadId))
        ->orderBy('idEtiqueta', 'ASC')
        ->get();

    return view('Administrador.Etiquetas.index', compact('accion', 'departamentos', 'etiquetas'));
}


public function store(Request $request)
{
    $request->validate([
        'nombreEtiqueta' => 'required|string|max:255',
        'categoriaEtiqueta' => 'required|string',
        'tiempoEtiqueta' => 'required|integer|min:1|max:60',
        'departamentoTicket_idDepartamento' => 'required|exists:departamentoticket,idDepartamentoTicket',
    ]);

    // Verificar los datos recibidos antes de crear
    $data = [
        'nombreEtiqueta' => $request->nombreEtiqueta,
        'categoriaEtiqueta' => $request->categoriaEtiqueta,
        'tiempoEtiqueta' => $request->tiempoEtiqueta,
        'departamentoTicket_idDepartamento' => $request->departamentoTicket_idDepartamento, // Asegúrate de que este campo tenga el nombre correcto
    ];


    // Crear el registro con los datos correctos
    Etiqueta::create($data);

    Session::flash('mensaje', '¡Etiqueta registrada correctamente!');

    return redirect()->route('etiqueta.gestionar');
}



public function edit($id)
{
    $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
    $etiqueta = Etiqueta::with('departamentoTicket.departamento')->findOrFail($id);
    
    $departamentoSeleccionado = [
        'id' => $etiqueta->departamentoTicket->idDepartamentoTicket,
        'text' => $etiqueta->departamentoTicket->departamento->nombre_departamento
    ];
    
    $departamentos = DepartamentoTicket::whereHas('departamento', function ($query) use ($unidadId) {
        $query->where('unidad_idUnidad', $unidadId);
    })->get();

    $accion = 'editar';

    $etiquetas = Etiqueta::with('departamentoTicket')
        ->whereHas('departamentoTicket.departamento', function ($query) use ($unidadId) {
            $query->where('unidad_idUnidad', $unidadId);
        })
        ->orderBy('idEtiqueta', 'ASC')
        ->get();

    return view('Administrador.Etiquetas.index', compact('etiqueta', 'etiquetas', 'departamentos', 'accion', 'departamentoSeleccionado'));
}

public function update(Request $request, $id)
{
    $request->validate([
        'nombreEtiqueta' => 'required|string|max:255',
        'categoriaEtiqueta' => 'required|string',
        'tiempoEtiqueta' => 'required|integer|min:1|max:60',
        'departamentoTicket_idDepartamento' => 'required|exists:departamentoticket,idDepartamentoTicket',
    ]);

    $etiqueta = Etiqueta::findOrFail($id);

    // Asignar cada campo explícitamente
    $etiqueta->nombreEtiqueta = $request->nombreEtiqueta;
    $etiqueta->categoriaEtiqueta = $request->categoriaEtiqueta;
    $etiqueta->tiempoEtiqueta = $request->tiempoEtiqueta;
    $etiqueta->departamentoTicket_idDepartamento = $request->departamentoTicket_idDepartamento;

    $etiqueta->save();

    Session::flash('mensaje', '¡Etiqueta actualizada correctamente!');

    return redirect()->route('etiqueta.gestionar');
}

public function confirmDelete($id)
{
    $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
    $etiqueta = Etiqueta::with('departamentoTicket.departamento')->findOrFail($id);
    $accion = 'eliminar';

    // Definir `$departamentoSeleccionado` como null para evitar el error en el caso de eliminar
    $departamentoSeleccionado = null;

    // Obtener la lista de etiquetas relacionadas con la unidad
    $etiquetas = Etiqueta::with('departamentoTicket.departamento')
        ->whereHas('departamentoTicket.departamento', function ($query) use ($unidadId) {
            $query->where('unidad_idUnidad', $unidadId);
        })
        ->orderBy('idEtiqueta', 'ASC')
        ->get();

    return view('Administrador.Etiquetas.index', compact('etiqueta', 'etiquetas', 'accion', 'departamentoSeleccionado'));
}



    public function destroy($id)
    {
        $etiqueta = Etiqueta::findOrFail($id);
        $etiqueta->delete();

        Session::flash('mensaje', '¡Etiqueta eliminada correctamente!');
        return redirect()->route('etiqueta.gestionar');
    }
}
