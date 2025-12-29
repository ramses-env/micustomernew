<?php

namespace App\Http\Controllers;

use App\Models\Unidad;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\Log;

class UnidadController extends Controller
{
    // Mostrar todas las unidades
    public function index()
    {
        $unidades = Unidad::orderBy('idUnidad', 'ASC')->get();
        $accion = 'crear';

        return view('Administrador.Unidades.index', compact('unidades', 'accion'));
    }

    // Mostrar el formulario de creación
    public function create()
    {
        $accion = 'crear';
        $unidades = Unidad::orderBy('idUnidad', 'ASC')->get();

        return view('Administrador.Unidades.index', compact('accion', 'unidades'));
    }

    // Guardar la nueva unidad
public function store(Request $request)
{
    $request->validate([
        'nombreUnidad' => 'required|string|max:255',
        'logo' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
    ]);

    // Procesar el logo si se proporciona
    $logo = null;
    if ($request->hasFile('logo')) {
        // Generar el nombre del archivo usando el nombre de la unidad
        $nombreUnidad = preg_replace('/[^A-Za-z0-9_\-]/', '_', $request->nombreUnidad); // Reemplazar caracteres especiales
        $extension = $request->file('logo')->getClientOriginalExtension();
        $fileName = $nombreUnidad . '.' . $extension;

        // Guardar el archivo con el nombre personalizado
        $logo = $request->file('logo')->storeAs('logos', $fileName, 'public');
    }

    $unidad = Unidad::create([
        'nombreUnidad' => $request->nombreUnidad,
        'logo' => $logo,
    ]);

    Session::flash('mensaje', '¡Unidad registrada correctamente!');

    return redirect()->route('unidad.gestionar');
}

    // Mostrar el formulario de edición
    public function edit($idUnidad)
    {
        $unidad = Unidad::findOrFail($idUnidad);
        $accion = 'editar';
        $unidades = Unidad::orderBy('idUnidad', 'ASC')->get(); // Cargar todas las unidades
    
        return view('Administrador.Unidades.index', compact('unidad', 'accion', 'unidades'));
    }
    
    // Actualizar la unidad
    public function update(Request $request, $idUnidad)
    {
        $request->validate([
            'nombreUnidad' => 'required|string|max:255',
            'logo' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $unidad = Unidad::findOrFail($idUnidad);
        $unidad->nombreUnidad = $request->nombreUnidad;

        // Actualizar el logo si se proporciona
        if ($request->hasFile('logo')) {
            $logo = $request->file('logo')->store('logos', 'public');
            $unidad->logo = $logo;
        }

        $unidad->save();

        Session::flash('mensaje', '¡Unidad actualizada correctamente!');

        return redirect()->route('unidad.gestionar');
    }

    // Confirmar eliminación de la unidad
    public function confirmDelete($idUnidad)
    {
        $unidad = Unidad::findOrFail($idUnidad);
        $accion = 'eliminar';
        $unidades = Unidad::orderBy('idUnidad', 'ASC')->get(); // Cargar todas las unidades


        return view('Administrador.Unidades.index', compact('unidad', 'accion','unidades'));
    }

    // Eliminar la unidad
    public function destroy($idUnidad)
    {
        $unidad = Unidad::findOrFail($idUnidad);
        $unidad->delete();

        Session::flash('mensaje', '¡Unidad eliminada correctamente!');

        return redirect()->route('unidad.gestionar');
    }
}
