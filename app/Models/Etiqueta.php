<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Etiqueta extends Model
{
    use HasFactory;

    // Nombre de la tabla
    protected $table = 'etiqueta';

    // Clave primaria
    protected $primaryKey = 'idEtiqueta';

 // Desactiva los timestamps automáticos
 public $timestamps = false;

    // Atributos asignables
    protected $fillable = [
        'nombreEtiqueta',
        'tiempoEtiqueta',
        'categoriaEtiqueta',
        'departamentoTicket_idDepartamento'
    ];

    /**
     * Relación: Una etiqueta pertenece a un departamento de ticket.
     */
    public function departamentoTicket()
    {
        return $this->belongsTo(DepartamentoTicket::class, 'departamentoTicket_idDepartamento');
    }

    /**
     * Relación: Una etiqueta puede estar relacionada con muchos tickets (módulos).
     */
    public function moduloTickets()
    {
        return $this->hasMany(ModuloTicket::class, 'etiqueta_idEtiqueta');
    }
    
}
