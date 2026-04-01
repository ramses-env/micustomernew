<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;

class ModuloTi extends Model
{
    use HasFactory;

    // Nombre de la tabla
    protected $table = 'moduloti';

    // Clave primaria
    protected $primaryKey = 'idModuloTi';

    public $timestamps = false; // Evita la asignación automática de timestamps

    // Atributos asignables
    protected $fillable = [
        'folioTi', 'estatusTi', 'estatusPrevioTi', 'prioridadTi', 'fCreacionTi', 'fCompromisoTi', 'evidenciaTi',
        'usuarioAsignadoTi', 'usuario_idUsuario', 'etiqueta_idEtiqueta', 'habitacionLugar_idHL', 'tiempoProduccionTi', 'comentarioTi', 'fCompletadoTi', 'tipo',
        'clasificacion', 'tipoActividad', 'costoMXN'
    ];


    protected $casts = [
        'fCreacionTi' => 'datetime', // Asegura que se convierta a Carbon automáticamente
        'fCompromisoTi' => 'datetime',
        'fCompletadoTi' => 'datetime',
        'costoMXN' => 'decimal:2',
    ];
    

    /**
     * Relación: Tecnología pertenece a un usuario.
     */
    public function usuario()
    {
        return $this->belongsTo(Usuario::class, 'usuario_idUsuario');
    }

    /**
     * Relación: Tecnología tiene una etiqueta.
     */
    public function etiqueta()
    {
        return $this->belongsTo(Etiqueta::class, 'etiqueta_idEtiqueta');
    }

    /**
     * Relación: Tecnología pertenece a una habitación o lugar.
     */
    public function habitacionLugar()
    {
        return $this->belongsTo(HabitacionLugar::class, 'habitacionLugar_idHL');
    }

        public function usuarioAsignado()
    {
        return $this->belongsTo(Usuario::class, 'usuarioAsignadoTi');
    }

    public static function getTickets($filters = [])
{
    $query = DB::table('moduloti as mt')
        ->join('etiqueta as e', 'mt.etiqueta_idEtiqueta', '=', 'e.idEtiqueta')
        ->join('departamentoticket as dt', 'e.departamentoTicket_idDepartamento', '=', 'dt.idDepartamentoTicket')
        ->join('departamentos as d', 'dt.departamento_idDepartamento', '=', 'd.id_departamento')
        ->join('usuario as u', 'mt.usuario_idUsuario', '=', 'u.idUsuario')
        ->leftJoin('usuario as u_asignado', 'mt.usuarioAsignadoTi', '=', 'u_asignado.idUsuario')
        ->join('habitacionlugar as hl', 'mt.habitacionLugar_idHL', '=', 'hl.idHL')
        ->join('areas as a', 'hl.areas_idAreas', '=', 'a.idAreas')
        ->join('unidad as un', 'a.unidad_idUnidad', '=', 'un.idUnidad');

    // 🔹 Filtrar por unidad
    if (!empty($filters['unidadId'])) {
        $query->where('un.idUnidad', '=', $filters['unidadId']);
    }

    // 🔹 Filtrar por rango de fechas
    if (!empty($filters['fechaInicio']) && !empty($filters['fechaFin'])) {
        $query->whereBetween(DB::raw('DATE(mt.fCreacionTi)'), [$filters['fechaInicio'], $filters['fechaFin']]);
    }

    // 🔹 Filtrar por tipo de Work Order
    if (!empty($filters['tipoWorkOrder'])) {
        $query->where('mt.tipo', $filters['tipoWorkOrder']);
    }

    // 🔹 Filtrar por ID de módulo
    if (!empty($filters['idModuloTi'])) {
        $query->where('mt.idModuloTi', '=', $filters['idModuloTi']);
    }

    // 🔹 Filtrar por término de búsqueda
    if (!empty($filters['searchTerm'])) {
        $query->where(function ($query) use ($filters) {
            $query->where('mt.folioTi', 'like', '%' . $filters['searchTerm'] . '%')
                ->orWhere('mt.prioridadTi', 'like', '%' . $filters['searchTerm'] . '%')
                ->orWhere('mt.estatusTi', 'like', '%' . $filters['searchTerm'] . '%')
                ->orWhere('e.nombreEtiqueta', 'like', '%' . $filters['searchTerm'] . '%')
                ->orWhere(DB::raw("CONCAT(a.nombreArea, ' - ', hl.nombreHL)"), 'like', '%' . $filters['searchTerm'] . '%')
                ->orWhere(DB::raw("CONCAT(u_asignado.nombreUsuario, ' ', u_asignado.apPaternoUsuario)"), 'like', '%' . $filters['searchTerm'] . '%')
                ->orWhere('d.nombre_departamento', 'like', '%' . $filters['searchTerm'] . '%');
        });
    }

    return $query->select(
        'mt.*',
        'a.nombreArea',
        'hl.nombreHL',
        'u.nombreUsuario as nombreUsuarioCreador',
        'u.apPaternoUsuario as apPaternoUsuarioCreador',
        'u.apMaternoUsuario as apMaternoUsuarioCreador',
        'e.nombreEtiqueta',
        'd.nombre_departamento as nombreDepartamentoTicket',
        DB::raw("CONCAT(u_asignado.nombreUsuario, ' ', u_asignado.apPaternoUsuario) as nombreAnfitrion")
    )
        ->orderBy('mt.idModuloTi', 'desc')
        ->get();
}

}
