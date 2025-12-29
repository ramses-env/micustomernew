<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class seguimientomantenimiento extends Model
{
    use HasFactory;

    // Especificamos la tabla que el modelo manejará
    protected $table = 'seguimiento_mantenimiento';

    // Definir la clave primaria
    protected $primaryKey = 'seguimiento_id';

    // Definir qué campos son asignables masivamente (método fillable)
    protected $fillable = [
        'comentario',
        'evidenciaseguimiento',
        'fechaseguimiento',
        'idModuloMantenimiento',
        'anfitrionseguimiento',  
    ];

    // Deshabilitamos la gestión de la marca de tiempo en este modelo (si no la necesitas)
    public $timestamps = false;

    // Relación con el modelo ModuloMantenimiento
    public function moduloMantenimiento()
    {
        return $this->belongsTo(ModuloMantenimiento::class, 'idModuloMantenimiento');
    }
}
