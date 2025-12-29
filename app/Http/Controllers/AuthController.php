<?php

namespace App\Http\Controllers;

use App\Helpers\CheckUnitiesAvaibles;
use Illuminate\Http\Request;
use App\Models\Usuario;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\Log; // Importar la clase Log

class AuthController extends Controller
{
    public function showLoginForm()
    {
        return view('auth.login');
    }

    public function login(Request $request)
    {
        // Validar los campos del formulario
        $request->validate([
            'userUsuario' => 'required',
            'contraseñaUsuario' => 'required',
        ]);

        // Buscar el usuario y cargar relaciones necesarias
        $usuario = Usuario::with(['rol', 'departamentoGeneral.departamento.unidad'])
            ->where('userUsuario', $request->userUsuario)
            ->first();

        if ($usuario && Hash::check($request->contraseñaUsuario, $usuario->contraseñaUsuario)) {
            // Cargar relaciones manualmente
            $departamentoGeneral = $usuario->departamentoGeneral;
            $departamento = $departamentoGeneral ? $departamentoGeneral->departamento : null;
            $unidad = $departamento ? $departamento->unidad : null;

            // Log de las relaciones manualmente cargadas
            // Log::info('Relaciones manualmente cargadas:', [
            //     'Departamento General' => $departamentoGeneral ? $departamentoGeneral->toArray() : 'Sin departamento general',
            //     'Departamento' => $departamento ? $departamento->toArray() : 'Sin departamento',
            //     'Unidad' => $unidad ? $unidad->toArray() : 'Sin unidad',
            // ]);

            // Log para verificar los datos del usuario
            // Log::info('Datos del usuario autenticado:', [
            //     'ID' => $usuario->idUsuario ?? 'Sin ID',
            //     'Nombre de usuario' => $usuario->userUsuario ?? 'Sin usuario',
            //     'Rol' => $usuario->rol->nombreRol ?? 'Sin rol',
            //     'Departamento' => $departamento->nombre_departamento ?? 'Sin departamento',
            //     'Unidad' => $unidad->nombreUnidad ?? 'Sin unidad',
            // ]);
            // Normalizar valores para comparación
            $rol = strtolower(trim($usuario->rol->nombreRol));
            // Iniciar sesión usando Auth
            Auth::login($usuario);
            $isAvaible = CheckUnitiesAvaibles::isAvaible($usuario->idUsuario);
            // Almacenar datos en sesión basados en relaciones manuales
            if ($unidad) {
                Session::put('unidad_id', $unidad->idUnidad);
                Session::put('nombreUnidad', $unidad->nombreUnidad);
            }
            Session::put('rol', $usuario->rol->nombreRol);
            Session::put('hasUnities', $isAvaible);
            // Redirigir según el rol y otras condiciones
            if (
                $rol === 'master' || $isAvaible
            ) {
                return redirect()->route('unidadNegocio');
            } else {
                return redirect()->route('bienvenida');
            }

            // Log::info('Nombre de la unidad almacenada en la sesión:', ['nombreUnidad' => $unidad->nombreUnidad]);
        }

        Log::warning('Intento de inicio de sesión fallido para el usuario: ' . $request->userUsuario);
        return back()->withErrors(['login' => '¡Usuario o contraseña incorrectos!']);
    }

    public function logout()
    {
        // Limpiar la sesión y cerrar sesión usando Auth
        Session::forget('unidad_id');
        Session::forget('nombreUnidad');
        Auth::logout();
        return redirect()->route('login');
    }
}
