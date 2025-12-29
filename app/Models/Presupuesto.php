<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Presupuesto extends Model
{
    protected $table = 'presupuestoglitch';
    protected $primaryKey = 'idPresupuestoGlitch';
    public $timestamps = false;

    protected $fillable = [
        'mesPresupuestoGlitch',
        'cantidadPresupuestoGlitch',
        'unidad_idUnidad',
        'añoPresupuestoGlitch',
    ];

    // Relación con la unidad
    public function unidad()
    {
        return $this->belongsTo(Unidad::class, 'unidad_idUnidad', 'idUnidad');
    }
}
