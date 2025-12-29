<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;
use App\Models\Usuario;

class BienvenidaController extends Controller
{
    // Mostrar la vista de bienvenida
    public function index()
    {
        // Verificar si el usuario está autenticado
        if (!Auth::check()) {
            return redirect()->route('login');
        }

        $idUsuario = Auth::id(); // Obtiene el id del usuario autenticado
        
        // Obtener el usuario de la base de datos
        $usuario = Usuario::find($idUsuario);

        if (!$usuario) {
            return redirect()->route('login');
        }

        // Obtener el id de la unidad seleccionada desde la sesión (solo para Master)
        if (Auth::user()->rol->nombreRol === 'Master') {
            $idUnidad = Session::get('idUnidadSeleccionada', $usuario->unidad_id); // Prioriza la unidad seleccionada en sesión
        } else {
            $idUnidad = $usuario->unidad_id; // Para otros roles, usa la unidad del usuario
        }

        // Obtener el nombre de la unidad seleccionada para mostrarlo en la vista
        $unidadSeleccionada = Session::get('nombreUnidad', $usuario->departamento->unidad->nombreUnidad ?? '--');
    
        return view('bienvenida', compact('usuario', 'unidadSeleccionada'));
    }
}
