<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class UnidadesUsuario extends Model
{
    protected $table = 'unidades_usuario'; // Nombre exacto de la tabla en la base de datos
    protected $primaryKey = 'id_unidad_usuario'; // Clave primaria personalizada

    public $timestamps = false; // Desactivar timestamps

    protected $fillable = ['unidad_id','usuario_id'];

    // Relación con la tabla DepartamentoGeneral si es necesario
    public function unidad()
    {
        return $this->belongsTo(Unidad::class, 'unidad_id');
    }
    public function usuario()
    {
        return $this->belongsTo(Usuario::class, 'usuario_id');
    }
}