<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Rol extends Model
{
    protected $table = 'roles'; // Nombre de la tabla
    protected $primaryKey = 'idRol'; // Clave primaria
    protected $fillable = ['nombreRol'];

    // Relación con los usuarios
    public function usuarios()
    {
        return $this->hasMany(Usuario::class, 'roles_idRol');
    }
}