
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\Monitoring\MonitoringController;

Route::get('/check-tickets/', [MonitoringController::class, 'checkTickets']);
Route::get('/check-tickets/banner', [MonitoringController::class, 'checkTicketsBanner']);