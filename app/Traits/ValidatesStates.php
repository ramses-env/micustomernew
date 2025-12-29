<?php

namespace App\Traits;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

trait ValidatesStates 
{
    public function validateStates(Request $request)
    {
        // Reglas de validación
        $rules = [
            'states' => 'string', // Asegurar que sea una cadena
        ];

        // Validar la solicitud
        $validator = Validator::make($request->all(), $rules);

        if ($validator->fails()) {
            return $this->sendError('Datos inválidos', $validator->errors(), 400);
        }

        // Obtener los estados como una cadena separada por comas
        $statesString = $request->query('states', 'Pendiente,En progreso,Completado,Cerrado,Retrasado');
        $states = explode(',', $statesString);

        // Validar cada estado individualmente
        $validStates = ['Pendiente', 'En progreso', 'Completado', 'Cerrado', 'Retrasado'];
        $invalidStates = array_diff($states, $validStates);

        if (!empty($invalidStates)) {
            return $this->sendError('Datos inválidos', 'Los siguientes estados no son válidos: ' . implode(', ', $invalidStates), 400);
        }

        return $states;
    }
}
