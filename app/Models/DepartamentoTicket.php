<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DepartamentoTicket extends Model
{
    use HasFactory;

    protected $table = 'departamentoticket';
    protected $primaryKey = 'idDepartamentoTicket';
    public $timestamps = false; // Desactiva los timestamps
    protected $fillable = ['departamento_idDepartamento'];


    /**
     * Relación: Un departamento de tickets puede tener muchas etiquetas.
     */
    public function etiquetas()
    {
        return $this->hasMany(Etiqueta::class, 'departamentoTicket_idDepartamento', 'idDepartamentoTicket');
    }

    public function departamento()
    {
        return $this->belongsTo(Departamento::class, 'departamento_idDepartamento', 'id_departamento');
    }

}
