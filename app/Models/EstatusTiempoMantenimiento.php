<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class EstatusTiempoMantenimiento extends Model
{
    use HasFactory;

    // Nombre de la tabla
    protected $table = 'estatustiempomantenimiento';

    // Clave primaria
    protected $primaryKey = 'idestatusTiempoMantenimiento';

    public $timestamps = false; // Evita la asignación automática de timestamps

    // Atributos asignables
    protected $fillable = [
        'fCreacionPendienteMantenimiento', 'fProgresoMantenimiento', 'fCompletadoMantenimiento', 
        'fRetrasadoMantenimiento', 'fCerradoMantenimiento', 'tiempoActividad', 'idModuloMantenimiento'
    ];

    /**
     * Relación: Un registro de tiempo de estatus pertenece a un módulo de mantenimiento.
     */
    public function moduloMantenimiento()
    {
        return $this->belongsTo(ModuloMantenimiento::class, 'idModuloMantenimiento');
    }
}
