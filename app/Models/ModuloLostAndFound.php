<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ModuloLostAndFound extends Model
{
    use HasFactory;

    // Nombre de la tabla
    protected $table = 'modulolostandfound';

    // Clave primaria
    protected $primaryKey = 'idmoduloLyf';

    // Desactivar timestamps automáticos
    public $timestamps = false;

    // Atributos asignables
    protected $fillable = [
        'folioLyf', 'estatusLyf', 'nombreObjetoLyf', 'valorObjetoLyf', 'telefonoAnfitrionLyf', 
        'entregadoPorLyf', 'destinatarioLyf', 'fEntradaObjetoLyf', 'fSalidaObjetoLyf', 'nombreAnfitrionLyf', 
        'evidenciaLyf', 'usuario_idUsuario', 'habitacionLugar_idHL', 'fVencimientoObjetoLyf'
    ];
    
    /**
     * Relación: Lost and Found pertenece a un usuario.
     */
    public function usuario()
    {
        return $this->belongsTo(Usuario::class, 'usuario_idUsuario');
    }

    /**
     * Relación: Lost and Found pertenece a una habitación o lugar.
     */
    public function habitacionLugar()
    {
        return $this->belongsTo(HabitacionLugar::class, 'habitacionLugar_idHL', 'idHL');
    }    
}
