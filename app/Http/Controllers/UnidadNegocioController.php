<?php

namespace App\Http\Controllers;

use App\Helpers\CheckUnitiesAvaibles;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use App\Models\Unidad;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\Log;

class UnidadNegocioController extends Controller
{
    public function index()
    {
        if (!Auth::check()) {
            return redirect()->route('login');
        }

        $usuario = Auth::user();

        // Cargar relaciones manualmente
        $departamentoGeneral = $usuario->departamentoGeneral;
        $departamento = $departamentoGeneral ? $departamentoGeneral->departamento : null;

        // Normalizar valores
        $rol = strtolower(trim($usuario->rol->nombreRol));
        $nombreDepartamento = strtolower(trim($departamento->nombre_departamento ?? ''));
        // Agregar logs para depuración
        Log::info('Datos del usuario en UnidadNegocioController@index:', [
            'Rol' => $rol,
            'Departamento' => $nombreDepartamento,
        ]);

        // Redirigir según el rol y el departamento
        if ($rol === 'master') {
            // Mostrar todas las unidades para usuarios Master
            $unidades = Unidad::all();
        } else{
            // Recuperar las unidades disponibles para el usuario
            $unidadesDisponibles = CheckUnitiesAvaibles::checkUnities($usuario->idUsuario);
            // Si el usuario no tiene unidades disponibles, redirigir
            if (empty($unidadesDisponibles)) {
                return redirect()->route('bienvenida');
            }
            // Filtrar las unidades disponibles
            $unidades = Unidad::whereIn('idUnidad', $unidadesDisponibles)->get();
        }

        // Log de unidades cargadas
        Log::info('Unidades cargadas para el usuario:', [
            'Unidades' => $unidades->toArray(),
        ]);

        return view('unidadNegocio', ['unidades' => $unidades]);
    }

    public function selectUnidad(Request $request)
    {
        $unidadSeleccionada = $request->input('idUnidad');
        $unidad = Unidad::find($unidadSeleccionada);

        if (!$unidad) {
            return back()->withErrors(['error' => 'Unidad no válida.']);
        }

        // Almacenar en la sesión
        Session::put('unidad_id', $unidad->idUnidad);
        Session::put('nombreUnidad', $unidad->nombreUnidad);

        return redirect()->route('bienvenida');
    }
}
