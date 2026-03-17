<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;

class ModuloTicket extends Model
{
    use HasFactory;

    // Nombre de la tabla
    protected $table = 'moduloticket';

    // Clave primaria
    protected $primaryKey = 'idModuloTicket';

    // Atributos asignables
    protected $fillable = [
        'folioTicket',
        'nombreHuespedTicket',
        'llegadaHuespedTicket',
        'salidaHuespedTicket',
        'prioridadTicket',
        'estatusTicket',
        'usuarioAsignadoTicket',
        'fCreacionTicket',
        'etiqueta_idEtiqueta',
        'usuario_idUsuario',
        'habitacionLugar_idHL',
        'tiempoProduccionTicket',
        'fTicketCompletado',
        'descripcionTicket',
        'fecha_programada',
        'fTicketEnProgreso',
        'fTicketCerrado',
        'comentarioFinalTicket',
    ];

    protected $casts = [
    'fCreacionTicket' => 'datetime',
    'fTicketCompletado' => 'datetime',
    'fecha_programada' => 'datetime',
];


    // Sobrescribir los nombres de columnas para timestamps
    public function getCreatedAtColumn()
    {
        return 'fCreacionTicket';
    }

public $timestamps = false;



    /**
     * Relación: Un ticket pertenece a un usuario.
     */
    public function usuario()
    {
        return $this->belongsTo(Usuario::class, 'usuario_idUsuario');
    }

    /**
     * Relación: Un ticket tiene una etiqueta.
     */
    public function etiqueta()
    {
        return $this->belongsTo(Etiqueta::class, 'etiqueta_idEtiqueta');
    }

    /**
     * Relación: Un ticket pertenece a una habitación o lugar.
     */
    // En Ticket.php
    public function habitacionLugar()
    {
        return $this->belongsTo(HabitacionLugar::class, 'habitacionLugar_idHL');
    }

    // En HabitacionLugar.php
    public function areas()
    {
        return $this->belongsTo(Area::class, 'area_idAreas');
    }


    public function departamentoGeneral()
    {
        return $this->belongsTo(DepartamentoGeneral::class, 'departamentoGeneral_idDepartamentoGeneral');
    }

    public function departamentoTicket()
    {
        return $this->belongsTo(DepartamentoTicket::class, 'departamentoGeneral_idDepartamentoTicket');
    }


    public static function getTickets($filters = [])
    {
        $query = DB::table('moduloticket as mt')
            ->leftJoin('etiqueta as e', 'mt.etiqueta_idEtiqueta', '=', 'e.idEtiqueta')
            ->leftJoin('departamentoticket as dt', 'e.departamentoTicket_idDepartamento', '=', 'dt.idDepartamentoTicket')
            ->leftJoin('departamentos as d', 'dt.departamento_idDepartamento', '=', 'd.id_departamento')
            ->join('usuario as u', 'mt.usuario_idUsuario', '=', 'u.idUsuario')
            ->leftJoin('usuario as u_asignado', 'mt.usuarioAsignadoTicket', '=', 'u_asignado.idUsuario')
            ->leftJoin('departamentogeneral as dg', 'u.departamentoGeneral_idDepartamentoGeneral', '=', 'dg.idDepartamentoGeneral')
            ->leftJoin('departamentos as dep', 'dg.departamento_idDepartamento', '=', 'dep.id_departamento')
            ->leftJoin('habitacionlugar as hl', 'mt.habitacionLugar_idHL', '=', 'hl.idHL')
            ->leftJoin('areas as a', 'hl.areas_idAreas', '=', 'a.idAreas')
            ->leftJoin('unidad as un', 'a.unidad_idUnidad', '=', 'un.idUnidad');

        if (!empty($filters['unidadId'])) {
            $query->where('un.idUnidad', '=', $filters['unidadId']);
        }

        if (!empty($filters['isRangeActive']) && $filters['isRangeActive']) {
            $query->where(function ($subQuery) use ($filters) {
                $subQuery->whereBetween(DB::raw('DATE(mt.fecha_programada)'), [$filters['fechaInicio'], $filters['fechaFin']])
                    ->orWhereBetween(DB::raw('DATE(mt.fCreacionTicket)'), [$filters['fechaInicio'], $filters['fechaFin']]);
            });
            $query->distinct('mt.idModuloTicket');
        }

        if (!empty($filters['searchTerm'])) {
            $query->where(function ($query) use ($filters) {
                $query->where('mt.nombreHuespedTicket', 'like', '%' . $filters['searchTerm'] . '%')
                    ->orWhere('mt.folioTicket', 'like', '%' . $filters['searchTerm'] . '%')
                    ->orWhere('mt.prioridadTicket', 'like', '%' . $filters['searchTerm'] . '%')
                    ->orWhere('mt.estatusTicket', 'like', '%' . $filters['searchTerm'] . '%')
                    ->orWhere('mt.usuarioAsignadoTicket', 'like', '%' . $filters['searchTerm'] . '%')
                    ->orWhere('e.nombreEtiqueta', 'like', '%' . $filters['searchTerm'] . '%')
                    ->orWhere(DB::raw("CONCAT(a.nombreArea, ' - ', hl.nombreHL)"), 'like', '%' . $filters['searchTerm'] . '%')
                    ->orWhere(DB::raw("CONCAT(u_asignado.nombreUsuario, ' ', u_asignado.apPaternoUsuario)"), 'like', '%' . $filters['searchTerm'] . '%')
                    ->orWhere('d.nombre_departamento', 'like', '%' . $filters['searchTerm'] . '%');
            });
        }

        if (!empty($filters['idModuloTicket'])) {
            $query->where('mt.idModuloTicket', '=', $filters['idModuloTicket']);
        }
        // Filtrar por un departamento específico**
        if (!empty($filters['departamento'])) {
            $query->where(DB::raw('LOWER(d.nombre_departamento)'), '=', strtolower($filters['departamento']));
        }

        return $query->select(
            'mt.*',
            'a.nombreArea',
            'hl.nombreHL',
            'u.nombreUsuario as nombreUsuarioCreador',
            'u.apPaternoUsuario as apPaternoUsuarioCreador',
            'u.apMaternoUsuario as apMaternoUsuarioCreador',
            'e.nombreEtiqueta',
            'd.nombre_departamento as nombreDepartamentoTicket', // Obtiene nombre desde 'departamentos' relacionado a 'departamentoTicket'
            'dep.nombre_departamento as nombreDepartamentoGeneral', // Obtiene nombre desde 'departamentos' relacionado a 'departamentoGeneral'
            DB::raw("CONCAT(u_asignado.nombreUsuario, ' ', u_asignado.apPaternoUsuario) as nombreAnfitrion")
        )
            ->orderBy('mt.idModuloTicket', 'desc')
            ->get();
    }
}
