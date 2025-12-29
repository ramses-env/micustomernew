<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Area extends Model
{
    use HasFactory;

    // Nombre de la tabla
    protected $table = 'areas';

    // Clave primaria
    protected $primaryKey = 'idAreas';

    public $timestamps = false;

    // Atributos asignables
    protected $fillable = [
        'nombreArea', 
        'unidad_idUnidad'
    ];

    /**
     * Relación: Un área pertenece a una unidad.
     */
    public function unidad()
    {
        return $this->belongsTo(Unidad::class, 'unidad_idUnidad');
    }

    /**
     * Relación: Un área tiene muchas habitaciones/lugares.
     */
       public function habitacionesLugares()
       {
           return $this->hasMany(HabitacionLugar::class, 'areas_idAreas', 'idAreas');
       }

       
}
