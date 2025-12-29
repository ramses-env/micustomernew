<?php

namespace App\Http\Controllers;

use App\Http\Controllers\TicketController;
use App\Http\Controllers\LostAndFoundController;
use App\Http\Controllers\TecnologiaController;
use App\Http\Controllers\GlitchController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class GeneralController extends Controller
{
    public function visualizar($module, $id)
{

    switch ($module) {
        case 'tickets':
            $controller = new TicketController();
            return $controller->visualizar($id);
        case 'lyf-object':
            $controller = new LostAndFoundController();
            return $controller->visualizarLyF($id);
        case 'glitch':
            $controller = new GlitchController();
            return $controller->visualizarGlitch($id);
        case 'ticketMantenimiento':
            $controller = new MantenimientoController();
            return $controller->visualizarTicketMantenimiento($id);
        case 'ticketsTi': // Nuevo caso para manejar tickets de Tecnología
            $controller = new TecnologiaController();
            return $controller->visualizarTicketTi($id);
        default:
            return response()->json(['error' => 'Módulo no encontrado'], 404);
    }
}
    
}
