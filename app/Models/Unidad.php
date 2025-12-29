<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Unidad extends Model
{
    protected $table = 'unidad'; // Nombre exacto de la tabla en la base de datos
    protected $primaryKey = 'idUnidad'; // Clave primaria personalizada

    public $timestamps = false; // Desactivar timestamps

    protected $fillable = ['nombreUnidad','logo'];

    // Relación con la tabla DepartamentoGeneral si es necesario
    public function departamentosGenerales()
    {
        return $this->hasMany(DepartamentoGeneral::class, 'unidad_idUnidad');
    }
}