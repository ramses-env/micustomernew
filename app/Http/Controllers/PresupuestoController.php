<?php

namespace App\Http\Controllers;

use App\Models\Presupuesto;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;

class PresupuestoController extends Controller
{

    // Obtener los meses disponibles para asignar presupuesto
    private function obtenerMesesDisponibles($unidadId)
{
    // Todos los meses del año
    $mesesDelAnio = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    // Obtener el año actual
    $anioActual = date('Y');
    $mesActual = date('n'); // Número del mes actual (1 para enero, 12 para diciembre)

    /*
     PRUEBAS
    
    $fechaActual = new \DateTime('2025-11-01'); 
    $anioActual = $fechaActual->format('Y');
        $mesActual = $fechaActual->format('n'); */

    // Obtener los meses que ya tienen presupuesto asignado para la unidad en el año actual
    $presupuestosAsignados = Presupuesto::where('unidad_idUnidad', $unidadId)
        ->where('añoPresupuestoGlitch', $anioActual)
        ->pluck('mesPresupuestoGlitch')
        ->toArray();

    // Filtrar los meses que ya tienen presupuesto asignado
    $mesesDisponibles = array_diff($mesesDelAnio, $presupuestosAsignados);

    // Si es diciembre, permitir asignar enero del próximo año (internamente manejarás el año, pero solo mostrarás 'Enero')
    if ($mesActual == 12) {
        $mesesDisponibles[] = 'Enero'; // Mostrar solo 'Enero' en el select
    }

    return $mesesDisponibles;
}


    // Muestra la lista de presupuestos
    public function index()
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

        if (!$unidadId) {
            return redirect()->route('presupuesto.index')->with('error', 'No se encontró una unidad válida para el usuario.');
        }

        // Filtrar y ordenar los presupuestos por la unidad
        $presupuestos = Presupuesto::where('unidad_idUnidad', $unidadId)
            ->orderBy('idPresupuestoGlitch', 'asc')
            ->get();

        // Obtener los meses disponibles para la unidad
        $mesesDisponibles = $this->obtenerMesesDisponibles($unidadId);

        // Si no hay meses disponibles, mostramos el mensaje
        if (empty($mesesDisponibles)) {
            Session::flash('message', 'Se han asignado todos los presupuestos para este año.');
        }

        return view('Administrador.Presupuestos.index', compact('presupuestos', 'mesesDisponibles'))
            ->with('accion', 'crear');
    }

    // Muestra el formulario de creación de presupuesto
    public function create()
    {
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster
        $accion = 'crear';

        // Obtener los meses disponibles para la unidad
        $mesesDisponibles = $this->obtenerMesesDisponibles($unidadId);

        // Si no hay meses disponibles, mostramos el mensaje
        if (empty($mesesDisponibles)) {
            Session::flash('message', 'Se han asignado todos los presupuestos para este año.');
        }

        return view('Administrador.Presupuestos.create', compact('accion', 'mesesDisponibles'));
    }

    public function store(Request $request)
    {
        $request->validate([
            'mesPresupuestoGlitch' => 'required|string',
            'cantidadPresupuestoGlitch' => 'required|numeric|min:0.01',
        ]);
    
        $presupuesto = new Presupuesto();
        $presupuesto->mesPresupuestoGlitch = $request->mesPresupuestoGlitch;
        $presupuesto->cantidadPresupuestoGlitch = $request->cantidadPresupuestoGlitch;
        $presupuesto->unidad_idUnidad = session('unidad_id'); // Usa el nombre correcto de la columna
    
        // Si se está asignando presupuesto en diciembre y el mes es 'Enero', asignar el año del próximo año
        if (date('n') == 12 && $request->mesPresupuestoGlitch == 'Enero') {
            $presupuesto->añoPresupuestoGlitch = date('Y') + 1; // Próximo año
        } else {
            $presupuesto->añoPresupuestoGlitch = date('Y'); // Año actual
        }
    
        $presupuesto->save();
    
        Session::flash('message', '¡Presupuesto asignado correctamente!');
    
        return redirect()->route('presupuesto.gestionar');
    }    

    // Muestra el formulario de edición de presupuesto
    public function edit($idPresupuesto)
{
    $accion = 'editar';
    $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

    $presupuesto = Presupuesto::where('idPresupuestoGlitch', $idPresupuesto)
        ->where('unidad_idUnidad', $unidadId)
        ->firstOrFail();

    // Obtener la lista de presupuestos para la unidad
    $presupuestos = Presupuesto::where('unidad_idUnidad', $unidadId)
        ->orderBy('idPresupuestoGlitch', 'asc')
        ->get();

    // Obtener los meses disponibles (puedes personalizar si es necesario mostrar algo distinto en la edición)
    $mesesDisponibles = $this->obtenerMesesDisponibles($unidadId);

    return view('Administrador.Presupuestos.index', compact('presupuesto', 'mesesDisponibles', 'accion', 'presupuestos'));
}


    public function update(Request $request, $idPresupuesto)
    {
        $request->validate([
            'cantidadPresupuestoGlitch' => 'required|numeric|min:0.01',
        ]);

        // Obtener el presupuesto y actualizarlo
        $presupuesto = Presupuesto::findOrFail($idPresupuesto);
        $presupuesto->cantidadPresupuestoGlitch = $request->cantidadPresupuestoGlitch;
        $presupuesto->save();

        Session::flash('message', '¡Presupuesto actualizado correctamente!');

        return redirect()->route('presupuesto.gestionar');
    }

    // Muestra el formulario de confirmación de eliminación
    public function confirmDelete($idPresupuesto)
{
    $accion = 'eliminar';

    // Obtener el ID de la unidad del usuario autenticado o seleccionado
    $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

    // Filtrar solo los presupuestos de esa unidad
    $presupuesto = Presupuesto::where('idPresupuestoGlitch', $idPresupuesto)
        ->where('unidad_idUnidad', $unidadId)
        ->firstOrFail();

    // Obtener la lista de presupuestos para la unidad
    $presupuestos = Presupuesto::where('unidad_idUnidad', $unidadId)
        ->orderBy('idPresupuestoGlitch', 'asc')
        ->get();

    return view('Administrador.Presupuestos.index', compact('presupuesto', 'accion', 'presupuestos'));
}


    public function destroy($idPresupuesto)
    {
        // Obtener el ID de la unidad del usuario autenticado o seleccionado
        $unidadId = session('unidad_id'); // Obtener la unidad para el usuario o el máster

        // Eliminar el presupuesto si pertenece a la unidad correspondiente
        $presupuesto = Presupuesto::where('idPresupuestoGlitch', $idPresupuesto)
            ->where('unidad_idUnidad', $unidadId)
            ->firstOrFail();

        if ($presupuesto) {
            $presupuesto->delete();
            Session::flash('message', '¡Presupuesto eliminado correctamente!');
        } else {
            Session::flash('error', 'No se pudo eliminar el presupuesto.');
        }

        return redirect()->route('presupuesto.gestionar');
    }
}
