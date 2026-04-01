<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\View;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {

    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        View::composer('*', function ($view) {
            $modulos = [
                ['name' => 'Tickets', 'icon' => 'fa-ticket', 'route' => 'tickets.index'], // Ruta con nombre actualizado
                ['name' => 'Mantenimiento', 'icon' => 'fa-screwdriver-wrench', 'route' => 'mantenimiento.index'], // Ruta con nombre actualizado
                ['name' => 'Tecnología', 'icon' => 'fa-wifi', 'route' => 'tecnologia.index'], // Ruta con nombre actualizado
                ['name' => 'Ama de Llaves', 'icon' => 'fa-broom', 'route' => 'ama-llaves.index'],
                ['name' => 'Lost & Found', 'icon' => 'fa-box-archive', 'route' => 'lost-found.index'], // Ruta con nombre actualizado */
                ['name' => 'Glitch', 'icon' => 'fa-users-slash', 'route' => 'glitch.index'], // Ruta con nombre actualizado
            ];
    
            $view->with('modulos', $modulos);
        });
    }
}    
