<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class HabitacionLugar extends Model
{
    use HasFactory;

    // Nombre de la tabla
    protected $table = 'habitacionlugar';

    // Clave primaria
    protected $primaryKey = 'idHL';

    public $timestamps = false;

    // Atributos asignables
    protected $fillable = [
        'nombreHL', 
        'areas_idAreas'
    ];

    /**
     * Relación: Una habitación pertenece a un área.
     */
    public function area()
    {
        return $this->belongsTo(Area::class, 'areas_idAreas', 'idAreas');
    }

    /**
     * Relación: Una habitación puede estar relacionada con muchos tickets (módulos).
     */
    public function moduloTickets()
    {
        return $this->hasMany(ModuloTicket::class, 'habitacionLugar_idHL');
    }

    /**
     * Relación: Una habitación puede estar relacionada con muchos glitches.
     */
    public function moduloGlitches()
    {
        return $this->hasMany(ModuloGlitch::class, 'habitacionLugar_idHL');
    }

    /**
     * Relación: Una habitación puede estar relacionada con muchos objetos en Lost & Found.
     */
    public function moduloLostAndFounds()
    {
        return $this->hasMany(ModuloLostAndFound::class, 'habitacionLugar_idHL');
    }

    /**
     * Relación: Una habitación puede estar relacionada con muchos mantenimientos.
     */
    public function moduloMantenimientos()
    {
        return $this->hasMany(ModuloMantenimiento::class, 'habitacionLugar_idHL');
    }

    /**
     * Relación: Una habitación puede estar relacionada con muchos módulos de TI.
     */
    public function moduloTis()
    {
        return $this->hasMany(ModuloTi::class, 'habitacionLugar_idHL');
    }
}
