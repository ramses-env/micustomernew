<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;

class ModuloMantenimiento extends Model
{
    use HasFactory;

    // Nombre de la tabla
    protected $table = 'modulomantenimiento';

    // Clave primaria
    protected $primaryKey = 'idModuloMantenimiento';

    public $timestamps = false; // Evita la asignación automática de timestamps

    // Atributos asignables
    protected $fillable = [
        'folioMantenimiento', 'estatusMantenimiento', 'prioridadMantenimiento', 'fCreacionMantenimiento', 
        'fCompromisoMantenimiento', 'evidenciaMantenimiento', 'usuarioAsignadoMantenimiento', 
        'usuario_idUsuario', 'etiqueta_idEtiqueta', 'habitacionLugar_idHL', 'comentarioMantenimiento',
        'tipo'
    ];

    /**
     * Relación: Mantenimiento pertenece a un usuario.
     */
    public function usuario()
    {
        return $this->belongsTo(Usuario::class, 'usuario_idUsuario');
    }

    /**
     * Relación: Mantenimiento tiene una etiqueta.
     */
    public function etiqueta()
    {
        return $this->belongsTo(Etiqueta::class, 'etiqueta_idEtiqueta');
    }

    /**
     * Relación: Mantenimiento pertenece a una habitación o lugar.
     */
    public function habitacionLugar()
    {
        return $this->belongsTo(HabitacionLugar::class, 'habitacionLugar_idHL');
    }

        /**
     * Relación: Mantenimiento tiene muchos tiempos de estatus.
     */
    public function tiemposEstatus()
    {
        return $this->hasMany(EstatusTiempoMantenimiento::class, 'idModuloMantenimiento');
    }

    // ModuloMantenimiento.php
public function estatusTiempo()
{
    return $this->hasOne(EstatusTiempoMantenimiento::class, 'idModuloMantenimiento');
}

public function seguimientomantenimiento()
{
    return $this->hasMany(seguimientomantenimiento::class, 'idModuloMantenimiento');
}


  // Método para obtener los tickets de mantenimiento filtrados por unidad
  public static function getTickets($filters = [])
    {
    $query = DB::table('modulomantenimiento as mm')
        ->join('etiqueta as e', 'mm.etiqueta_idEtiqueta', '=', 'e.idEtiqueta')
        ->join('habitacionlugar as hl', 'mm.habitacionLugar_idHL', '=', 'hl.idHL')
        ->join('areas as a', 'hl.areas_idAreas', '=', 'a.idAreas')
        ->join('unidad as un', 'a.unidad_idUnidad', '=', 'un.idUnidad')
        ->join('usuario as u', 'mm.usuario_idUsuario', '=', 'u.idUsuario')
        ->leftJoin('usuario as u_asignado', 'mm.usuarioAsignadoMantenimiento', '=', 'u_asignado.idUsuario')
        ->leftJoin('seguimiento_mantenimiento as sm', 'mm.idModuloMantenimiento', '=', 'sm.idModuloMantenimiento'); 
    // Filtrar por unidad seleccionada
    if (!empty($filters['unidadId'])) {
        $query->where('un.idUnidad', '=', $filters['unidadId']);
    }

    // Filtrar por fechas si ambas están presentes
    if (!empty($filters['fechaInicio']) && !empty($filters['fechaFin'])) {
        $query->whereBetween(DB::raw('DATE(mm.fCreacionMantenimiento)'), [$filters['fechaInicio'], $filters['fechaFin']]);
    }

    // Filtrar por término de búsqueda si se proporciona
    if (!empty($filters['searchTerm'])) {
        $query->where(function ($q) use ($filters) {
            $q->where('mm.folioMantenimiento', 'like', '%' . $filters['searchTerm'] . '%')
                ->orWhere('mm.prioridadMantenimiento', 'like', '%' . $filters['searchTerm'] . '%')
                ->orWhere('mm.estatusMantenimiento', 'like', '%' . $filters['searchTerm'] . '%')
                ->orWhere('u.nombreUsuario', 'like', '%' . $filters['searchTerm'] . '%')
                ->orWhere('e.nombreEtiqueta', 'like', '%' . $filters['searchTerm'] . '%')
                ->orWhere(DB::raw("CONCAT(a.nombreArea, ' - ', hl.nombreHL)"), 'like', '%' . $filters['searchTerm'] . '%')
                ->orWhere(DB::raw("CONCAT(u_asignado.nombreUsuario, ' ', u_asignado.apPaternoUsuario)"), 'like', '%' . $filters['searchTerm'] . '%')
                ->orWhere('mm.tipo', 'like', '%' . $filters['searchTerm'] . '%');
        });
    }

     // 🔹 Filtrar por tipo de Work Order
    if (!empty($filters['tipoWorkOrder'])) {
        $query->where('mt.tipo', $filters['tipoWorkOrder']);
    }

    // Filtrar por ID de ticket si es proporcionado
    if (!empty($filters['idModuloMantenimiento'])) {
        $query->where('mm.idModuloMantenimiento', '=', $filters['idModuloMantenimiento']);
    }

    // Ejecutar la consulta y retornar los resultados
    return $query->select(
        'mm.idModuloMantenimiento',
        'mm.folioMantenimiento',
        'mm.estatusMantenimiento',
        'mm.prioridadMantenimiento',
        'mm.fCreacionMantenimiento',
        'mm.fCompromisoMantenimiento',
        'mm.evidenciaMantenimiento',
        'mm.usuarioAsignadoMantenimiento',
        'mm.usuario_idUsuario',
        'mm.etiqueta_idEtiqueta',
        'mm.habitacionLugar_idHL',
        'mm.comentarioMantenimiento',
        'mm.tipo',
        'mm.clasificacion',
        'mm.tipoActividad',
        'mm.costoMXN',
        'a.nombreArea as areaNombre',
        'hl.nombreHL as habitacionLugarNombre',
        'u.nombreUsuario as usuarioNombre',
        'u.apPaternoUsuario as usuarioApellidoPaterno',
        'u.apMaternoUsuario as usuarioApellidoMaterno',
        'e.nombreEtiqueta as etiquetaNombre',
        DB::raw("CONCAT(u_asignado.nombreUsuario, ' ', u_asignado.apPaternoUsuario) as nombreAnfitrion"),
        DB::raw('COUNT(sm.seguimiento_id) as cantidad_comentarios')
    )
    ->groupBy(
        'mm.idModuloMantenimiento', 'mm.folioMantenimiento', 'mm.estatusMantenimiento', 'mm.prioridadMantenimiento',
        'mm.fCreacionMantenimiento', 'mm.fCompromisoMantenimiento', 'mm.evidenciaMantenimiento', 'mm.usuarioAsignadoMantenimiento',
        'mm.usuario_idUsuario', 'mm.etiqueta_idEtiqueta', 'mm.habitacionLugar_idHL', 'mm.comentarioMantenimiento', 'mm.tipo', 'mm.clasificacion', 'mm.tipoActividad', 'mm.costoMXN',
        'a.idAreas', 'a.nombreArea',
        'hl.idHL', 'hl.nombreHL',
        'u.idUsuario', 'u.nombreUsuario', 'u.apPaternoUsuario', 'u.apMaternoUsuario',
        'e.idEtiqueta', 'e.nombreEtiqueta',
        'u_asignado.idUsuario', 'u_asignado.nombreUsuario', 'u_asignado.apPaternoUsuario'
    )
    ->orderBy('mm.idModuloMantenimiento', 'desc')
    ->get();
}

}
