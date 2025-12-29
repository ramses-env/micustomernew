<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Foundation\Auth\User as Authenticatable;

class Usuario extends Authenticatable
{
    use HasFactory;

    protected $table = 'usuario'; // Nombre exacto de la tabla
    protected $primaryKey = 'idUsuario'; // Clave primaria personalizada
    public $timestamps = false; // Desactivar timestamps

    protected $fillable = [
        'nombreUsuario', 'apPaternoUsuario', 'apMaternoUsuario', 
        'userUsuario', 'contraseñaUsuario', 'codigoUsuario', 
        'departamentoGeneral_idDepartamentoGeneral', 'roles_idRol'
    ];

    // Relación con el modelo Rol
    public function rol()
    {
        return $this->belongsTo(Rol::class, 'roles_idRol');
    }
    

    // Relación con el modelo DepartamentoGeneral
    public function departamentoGeneral()
    {
        return $this->belongsTo(DepartamentoGeneral::class, 'departamentoGeneral_idDepartamentoGeneral');
    }

    // Relación con la unidad a través de DepartamentoGeneral y Departamentos
    public function unidad()
    {
        return $this->hasOneThrough(
            Unidad::class,
            Departamento::class,
            'id_departamento',                        // Clave primaria en Departamentos referenciada en DepartamentoGeneral
            'idUnidad',                               // Clave primaria en Unidad
            'departamentoGeneral_idDepartamentoGeneral', // Clave foránea en Usuario que apunta a DepartamentoGeneral
            'unidad_idUnidad'                         // Clave foránea en Departamentos que apunta a Unidad
        );
    }

    public function departamento()
{
    return $this->hasOneThrough(
        Departamento::class, // Modelo final al que se accede
        DepartamentoGeneral::class, // Modelo intermedio
        'idDepartamentoGeneral', // Llave foránea en DepartamentoGeneral
        'id_departamento', // Llave foránea en Departamentos
        'departamentoGeneral_idDepartamentoGeneral', // Llave local en Usuario
        'departamento_idDepartamento' // Llave local en DepartamentoGeneral
    );
}


}
