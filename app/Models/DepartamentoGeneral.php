<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DepartamentoGeneral extends Model
{
    use HasFactory;

    protected $table = 'departamentogeneral';
    protected $primaryKey = 'idDepartamentoGeneral';
    public $timestamps = false; // Desactiva los timestamps
    protected $fillable = ['departamento_idDepartamento'];

    /**
     * Relación: Un DepartamentoGeneral pertenece a un Departamento.
     */
    public function departamento()
    {
        return $this->belongsTo(Departamento::class, 'departamento_idDepartamento', 'id_departamento');
    }

    /**
     * Relación: Un DepartamentoGeneral puede tener varios Usuarios.
     */
    public function usuarios()
    {
        return $this->hasMany(Usuario::class, 'departamentoGeneral_idDepartamentoGeneral', 'idDepartamentoGeneral');
    }
}
