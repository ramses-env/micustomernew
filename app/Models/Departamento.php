<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Departamento extends Model
{
    use HasFactory;

    protected $table = 'departamentos';
    public $timestamps = false; // Desactiva los timestamps
    protected $primaryKey = 'id_departamento';
    protected $fillable = ['nombre_departamento', 'unidad_idUnidad'];

    /**
     * Relación: Un departamento pertenece a una unidad.
     */
    public function unidad()
    {
        return $this->belongsTo(Unidad::class, 'unidad_idUnidad', 'idUnidad');
    }

    /**
     * Relación: Un departamento puede tener múltiples registros en `departamentogeneral`.
     */
    public function departamentoGenerales()
    {
        return $this->hasMany(DepartamentoGeneral::class, 'departamento_idDepartamento', 'id_departamento');
    }

    /**
     * Relación: Un departamento puede tener múltiples registros en `departamentoticket`.
     */
    public function departamentoTickets()
    {
        return $this->hasMany(DepartamentoTicket::class, 'departamento_idDepartamento', 'id_departamento');
    }
    
    public function tieneTicket()
{
    return $this->hasOne(DepartamentoTicket::class, 'departamento_idDepartamento', 'id_departamento');
}

}
