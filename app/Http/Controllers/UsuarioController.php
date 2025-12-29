<?php

namespace App\Http\Controllers;

use App\Helpers\CheckUnitiesAvaibles;
use App\Models\Usuario;
use App\Models\DepartamentoGeneral;
use App\Models\Departamento;
use App\Models\Unidad;
use App\Models\Rol;
use App\Models\UnidadesUsuario;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Auth;

class UsuarioController extends Controller
{

    // Muestra la lista de usuarios
    // Muestra la lista de usuarios
    public function index(Request $request)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        if (!$unidadId) {
            return redirect()->route('usuario.index')->with('error', 'No se encontró una unidad válida para el usuario.');
        }

        // Obtener el término de búsqueda
        $searchTerm = $request->input('searchTermUsuario');

        // Filtrar usuarios si hay un término de búsqueda
        $usuariosQuery = Usuario::with('departamentoGeneral.departamento', 'rol')
            ->whereHas('departamentoGeneral.departamento', function ($query) use ($unidadId) {
                $query->where('unidad_idUnidad', $unidadId);
            });

        if ($searchTerm) {
            $usuariosQuery->where(function ($query) use ($searchTerm) {
                // Buscar en nombre, apellidos y nombre de usuario
                $query->where('userUsuario', 'like', '%' . $searchTerm . '%')
                    ->orWhere('nombreUsuario', 'like', '%' . $searchTerm . '%')
                    ->orWhere('apPaternoUsuario', 'like', '%' . $searchTerm . '%')
                    ->orWhere('apMaternoUsuario', 'like', '%' . $searchTerm . '%')
                    // Buscar en la concatenación de nombre y apellidos
                    ->orWhereRaw("CONCAT(nombreUsuario, ' ', apPaternoUsuario, ' ', apMaternoUsuario) LIKE ?", ['%' . $searchTerm . '%'])
                    // Buscar en el nombre del departamento
                    ->orWhereHas('departamentoGeneral.departamento', function ($query) use ($searchTerm) {
                        $query->where('nombre_departamento', 'like', '%' . $searchTerm . '%');
                    })
                    // Buscar en el nombre del rol
                    ->orWhereHas('rol', function ($query) use ($searchTerm) {
                        $query->where('nombreRol', 'like', '%' . $searchTerm . '%');
                    });
            });
        }

        // Obtener los usuarios filtrados
        $usuarios = $usuariosQuery->orderBy('idUsuario', 'asc')->get();
        $departamentos = DepartamentoGeneral::all();
        $roles = Rol::all();
        $unidades = Unidad::all(); // Obtener todas las unidades

        // Definir $departamentoSeleccionado como null para el caso de creación
        $departamentoSeleccionado = null;

        return view('Administrador.Usuarios.index', compact('usuarios', 'departamentos', 'roles', 'unidades', 'departamentoSeleccionado', 'unidadId'))
            ->with('accion', 'crear');
    }

    public function create()
    {
        $departamentos = DepartamentoGeneral::all();
        $roles = Rol::all();

        return view('Administrador.Usuarios.create', compact('departamentos', 'roles'))->with('accion', 'crear');
    }

    public function store(Request $request)
    {
        $request->validate([
            'nombre' => 'required|string|max:255',
            'apPaternoUsuario' => 'required|string|max:255',
            'apMaternoUsuario' => 'nullable|string|max:255',
            'userUsuario' => 'required|string|max:255|unique:usuario,userUsuario',
            'contraseñaUsuario' => 'nullable|string|min:8',
            'codigoUsuario' => 'required|string|min:8',
            'departamentoGeneral' => 'required|integer',
            'rol' => 'required|integer',
        ]);

        $usuario = new Usuario();
        $usuario->nombreUsuario = $request->nombre;
        $usuario->apPaternoUsuario = $request->apPaternoUsuario;
        $usuario->apMaternoUsuario = $request->apMaternoUsuario;
        $usuario->userUsuario = $request->userUsuario;
        $usuario->codigoUsuario = $request->codigoUsuario;
        $usuario->departamentoGeneral_idDepartamentoGeneral = $request->departamentoGeneral;
        $usuario->roles_idRol = $request->rol;
        if ($request->filled('contraseñaUsuario')) {
            $usuario->contraseñaUsuario = Hash::make($request->contraseñaUsuario);
        }

        $usuario->save();

        if ($request->unidades) {
            // Inserción masiva para optimizar
            $selectedUnities = collect($request->unidades);
            // Agregar ID de la unidad de la sesión
            $selectedUnities->push(session('unidad_id'));
            $data = $selectedUnities->map(function ($unidad) use ($usuario) {
                return [
                    'unidad_id' => $unidad,
                    'usuario_id' => $usuario->idUsuario,
                ];
            });

            UnidadesUsuario::insert($data->toArray());
        }

        Session::flash('message', '¡Usuario creado correctamente!');

        return redirect()->route('usuario.gestionar');
    }


    public function edit($id)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        // Cargar el usuario con las relaciones necesarias para acceder al nombre del departamento
        $usuario = Usuario::with('departamentoGeneral.departamento')->findOrFail($id);
        // Verifica que el departamento esté disponible antes de acceder a su nombre
        $departamentoSeleccionado = [
            'id' => $usuario->departamentoGeneral->idDepartamentoGeneral,
            'text' => $usuario->departamentoGeneral->departamento->nombre_departamento ?? 'Departamento no encontrado'
        ];

        $accion = 'editar';
        $idUsuario = $usuario->idUsuario;
        $usuarios = Usuario::with('departamentoGeneral')
            ->orderBy('idUsuario', 'ASC')
            ->get();

        $roles = Rol::all();
        $departamentos = DepartamentoGeneral::all();
        $unidades = Unidad::all(); // Obtener todas las unidades
        $unidadesUsuario = CheckUnitiesAvaibles::checkUnities($usuario->idUsuario);

        return view('Administrador.Usuarios.index', compact('usuario', 'usuarios', 'accion', 'departamentoSeleccionado', 'idUsuario', 'roles', 'departamentos', 'unidades', 'unidadesUsuario', 'unidadId'));
    }




    public function update(Request $request, $idUsuario)
    {
        $request->validate([
            'nombre' => 'required|string|max:255',
            'apPaternoUsuario' => 'required|string|max:255',
            'apMaternoUsuario' => 'nullable|string|max:255',
            'userUsuario' => 'required|string|max:255',
            'codigoUsuario' => 'required|string|min:8',
            'departamentoGeneral' => 'required|integer',
            'rol' => 'required|integer',
        ]);

        $usuario = Usuario::findOrFail($idUsuario);
        $usuario->nombreUsuario = $request->nombre;
        $usuario->apPaternoUsuario = $request->apPaternoUsuario;
        $usuario->apMaternoUsuario = $request->apMaternoUsuario;
        $usuario->userUsuario = $request->userUsuario;

        if ($request->filled('contraseñaUsuario')) {
            $usuario->contraseñaUsuario = Hash::make($request->contraseñaUsuario);
        }

        $usuario->codigoUsuario = $request->codigoUsuario;
        $usuario->departamentoGeneral_idDepartamentoGeneral = $request->departamentoGeneral;
        $usuario->roles_idRol = $request->rol;
        $usuario->save();
        if ($request->activeAccess === '1') {
            // Caso: Cuenta con accesos activos
            $unidadesSeleccionadas = collect($request->unidades);
            if ($unidadesSeleccionadas->isEmpty()) {
                // Eliminar todas las unidades asociadas si no hay ninguna seleccionada
                UnidadesUsuario::where('usuario_id', $usuario->idUsuario)->delete();
            } else {
                // Agregar ID de la unidad de la sesión
                $unidadesSeleccionadas->push(session('unidad_id'));
                // Eliminar las unidades no seleccionadas
                UnidadesUsuario::where('usuario_id', $usuario->idUsuario)
                    ->whereNotIn('unidad_id', $unidadesSeleccionadas)
                    ->delete();
                // Crear o actualizar las unidades seleccionadas
                $unidadesSeleccionadas->each(function ($unidadId) use ($usuario) {
                    UnidadesUsuario::updateOrCreate([
                        'unidad_id' => $unidadId,
                        'usuario_id' => $usuario->idUsuario,
                    ]);
                });
            }
        } elseif ($request->unidades) {
            // Inserción masiva para optimizar
            $selectedUnities = collect($request->unidades);
            // Agregar ID de la unidad de la sesión
            $selectedUnities->push(session('unidad_id'));
            $data = $selectedUnities->map(function ($unidad) use ($usuario) {
                return [
                    'unidad_id' => $unidad,
                    'usuario_id' => $usuario->idUsuario,
                ];
            });
            UnidadesUsuario::insert($data->toArray());
        }


        Session::flash('message', '¡Usuario actualizado correctamente!');

        return redirect()->route('usuario.gestionar');
    }

    public function confirmDelete($idUsuario)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

        $usuario = Usuario::where('idUsuario', $idUsuario)
            ->whereHas('departamentoGeneral.departamento', function ($query) use ($unidadId) {
                $query->where('unidad_idUnidad', $unidadId);
            })
            ->firstOrFail();

        $departamentos = DepartamentoGeneral::all();
        $roles = Rol::all();
        $usuarios = Usuario::with('departamentoGeneral.departamento', 'rol')
            ->whereHas('departamentoGeneral.departamento', function ($query) use ($unidadId) {
                $query->where('unidad_idUnidad', $unidadId);
            })
            ->orderBy('idUsuario', 'asc')
            ->get();

        return view('Administrador.Usuarios.index', compact('usuario', 'usuarios', 'departamentos', 'roles'))
            ->with('accion', 'eliminar')
            ->with('idUsuario', $idUsuario);
    }

    public function destroy($idUsuario)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

        $usuario = Usuario::where('idUsuario', $idUsuario)
            ->whereHas('departamentoGeneral.departamento', function ($query) use ($unidadId) {
                $query->where('unidad_idUnidad', $unidadId);
            })
            ->firstOrFail();

        if ($usuario) {
            $usuario->delete();
            Session::flash('message', '¡Usuario eliminado correctamente!');
        } else {
            Session::flash('error', 'No se pudo eliminar el usuario.');
        }

        return redirect()->route('usuario.gestionar');
    }
}
