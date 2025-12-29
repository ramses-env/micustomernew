<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ModuloGlitch extends Model
{
    use HasFactory;

    // Nombre de la tabla
    protected $table = 'moduloglitch';

    // Clave primaria
    protected $primaryKey = 'idModuloGlitch';

    // Desactivar timestamps automáticos
    public $timestamps = false;

    // Atributos asignables
    protected $fillable = [
        'folioGlitch', 'estatusGlitch', 'nombreHuespedGlitch', 'habitacionHuespedGlitch', 
        'llegadaHuespedGlitch', 'salidaHuespedGlitch', 'descripcionGlitch', 'solucionGlitch', 'costosGlitch', 
        'ingresosGlitch', 'balanceGlitch', 'evidenciaGlitch', 'anfitrionGlitch', 'fcreacionGlitch', 
        'fcierreGlitch', 'usuario_idUsuario', 'habitacionLugar_idHL'
    ];

    /**
     * Relación: Glitch pertenece a un usuario.
     */
    public function usuario()
    {
        return $this->belongsTo(Usuario::class, 'usuario_idUsuario');
    }

    /**
     * Relación: Glitch pertenece a una habitación o lugar.
     */
    public function habitacionLugar()
    {
        return $this->belongsTo(HabitacionLugar::class, 'habitacionLugar_idHL');
    }

}