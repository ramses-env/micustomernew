<?php

namespace App\Http\Controllers;

use App\Models\Departamento;
use App\Models\DepartamentoGeneral;
use App\Models\DepartamentoTicket;
use App\Models\Etiqueta;
use App\Models\ModuloTicket;
use App\Models\Usuario;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;

class DepartamentoController extends Controller
{

    public function index()
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $departamentos = Departamento::where('unidad_idUnidad', $unidadId)->get();
        $accion = 'crear';

        return view('Administrador.Departamentos.index', compact('departamentos', 'accion'));
    }

    public function store(Request $request)
    {
        $request->validate([
            'nombre_departamento' => 'required|string|max:255',
            'tipoDepartamento' => 'required|string|in:utilizaTicket,noUtilizaTicket',
        ]);

        // Obtener el id de la unidad actual del usuario o la seleccionada si es Máster
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

        // Crear el departamento principal
        $departamento = Departamento::create([
            'nombre_departamento' => $request->nombre_departamento,
            'unidad_idUnidad' => $unidadId,
        ]);

        // Insertar en las tablas correspondientes dependiendo de la selección del radio button
        if ($request->tipoDepartamento === 'utilizaTicket') {
            // Insertar en ambas tablas `departamentogeneral` y `departamentoticket`
            DepartamentoGeneral::create(['departamento_idDepartamento' => $departamento->id_departamento]);

            // Cambiar el campo a `departamento_idDepartamento` para coincidir con el nombre en la tabla
            DepartamentoTicket::create(['departamento_idDepartamento' => $departamento->id_departamento]);
        } else {
            // Insertar solo en `departamentogeneral`
            DepartamentoGeneral::create(['departamento_idDepartamento' => $departamento->id_departamento]);
        }

        Session::flash('message', '¡Departamento creado exitosamente!');
        return redirect()->route('departamento.gestionar');
    }


    public function edit($id)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $departamento = Departamento::where('unidad_idUnidad', $unidadId)->findOrFail($id);
        $departamentos = Departamento::where('unidad_idUnidad', $unidadId)->get();
        $accion = 'editar';
        $idDepartamento = $id;

        return view('Administrador.Departamentos.index', compact('departamento', 'departamentos', 'accion', 'idDepartamento'));
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'nombre_departamento' => 'required|string|max:255',
        ]);

        $departamento = Departamento::findOrFail($id);
        $departamento->update($request->all());

        Session::flash('message', '¡Departamento actualizado exitosamente!');
        return redirect()->route('departamento.gestionar');
    }

    public function confirmDelete($id)
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $departamento = Departamento::where('unidad_idUnidad', $unidadId)->findOrFail($id);
        $departamentos = Departamento::where('unidad_idUnidad', $unidadId)->get();
        $accion = 'eliminar';
        $idDepartamento = $id;

        return view('Administrador.Departamentos.index', compact('departamento', 'departamentos', 'accion', 'idDepartamento'));
    }

    public function destroy($id)
    {
        $departamento = Departamento::findOrFail($id);
        if (!$departamento) {
            Session::flash('message', '¡El departamento no existe!');
            return redirect()->route('departamento.gestionar');
        }   

        // Si no tiene registros asociados, permite la eliminación
        $departamento->delete();

        Session::flash('message', '¡Departamento eliminado exitosamente!');
        return redirect()->route('departamento.gestionar');
    }

    public function validateRelaciones($id)
    {
        $departamento = Departamento::findOrFail($id);
        if (!$departamento) {
            return response()->json(['success' => false, 'message' => 'El departamento no existe.']);
        }
        $departamentoId = $departamento->id_departamento;
        // Verificar si el departamento tiene registros asociados en la tabla de etiquetas
        $tieneTicket = DepartamentoTicket::where('departamento_idDepartamento', $departamentoId)->exists();
        if ($tieneTicket) {
            $departamentoTicket = DepartamentoTicket::where('departamento_idDepartamento', $departamentoId)->first();
            $tickestExist = Etiqueta::where('departamentoTicket_idDepartamento', $departamentoTicket->idDepartamentoTicket)->exists();
            if ($tickestExist) {
                return response()->json(['success' => false, 'message' => 'No se puede eliminar el departamento porque tiene etiquetas asociadas.']);
            }
        }
        // Obtener el id del departamento general
        $departamentoGeneral = DepartamentoGeneral::where('departamento_idDepartamento', $departamentoId)->first();
        $usuarioExist = Usuario::where('departamentoGeneral_idDepartamentoGeneral', $departamentoGeneral->idDepartamentoGeneral)->exists();
        if ($usuarioExist) {
            return response()->json(['success' => false, 'message' => 'No se puede eliminar el departamento porque tiene usuarios asociados.']);
        }


        return response()->json(['success' => true]);
    }
}
