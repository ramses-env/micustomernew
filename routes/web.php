<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UnidadNegocioController;
use App\Http\Controllers\BienvenidaController;
use App\Http\Controllers\GeneralController;
use App\Http\Controllers\BusquedaController;
use App\Http\Controllers\TicketController;
use App\Http\Controllers\MantenimientoController;
use App\Http\Controllers\TecnologiaController;
use App\Http\Controllers\LostAndFoundController;
use App\Http\Controllers\GlitchController;
use App\Http\Controllers\UnidadController;
use App\Http\Controllers\UsuarioController;
use App\Http\Controllers\DepartamentoController;
use App\Http\Controllers\EtiquetaController;
use App\Http\Controllers\PresupuestoController;
use App\Http\Controllers\AreaLugarController;

// API Controllers
use App\Http\Controllers\Api\Glitch\GlitchApiController;
use App\Http\Controllers\Api\LostFound\LostFoundApiController;
use App\Http\Controllers\Api\Mantenimiento\ManttoTicketsApiController;
use App\Http\Controllers\Api\Mantenimiento\PreventivoGanttController;
use App\Http\Controllers\Api\Tecnologia\TecnologiaApiController;
use App\Http\Controllers\Api\Tickets\ModuleTicketsApiController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
*/

// --- AUTHENTICATION ---
Route::get('/', [AuthController::class, 'showLoginForm'])->name('login');
Route::post('/', [AuthController::class, 'login'])->middleware('throttle:5,1');
Route::get('/logout', [AuthController::class, 'logout'])->name('logout');


// --- PROTECTED ROUTES (Logged Users) ---
Route::middleware('auth')->group(function () {

    // --- DASHBOARD & NAVIGATION ---
    Route::get('/unidadNegocio', [UnidadNegocioController::class, 'index'])->name('unidadNegocio');
    Route::post('/unidadNegocio', [UnidadNegocioController::class, 'selectUnidad'])->name('selectUnidad');
    Route::get('/bienvenida', [BienvenidaController::class, 'index'])->name('bienvenida');
    Route::view('/ama-llaves', 'ama-llaves.index')->name('ama-llaves.index');

    // --- API / SEARCH ENDPOINTS ---
    Route::prefix('api')->group(function () {
        // Busquedas Generales
        Route::get('/buscar-habitaciones', [BusquedaController::class, 'buscarHabitaciones']);
        Route::get('/buscar-anfitriones', [BusquedaController::class, 'buscarAnfitriones']);
        Route::get('/buscar-departamentos', [BusquedaController::class, 'buscarDepartamentos']);
        Route::get('/buscar-lugares', [BusquedaController::class, 'buscarLugares']);
        Route::get('/buscar-areas', [BusquedaController::class, 'buscarAreas']);
        Route::get('/buscar-departamentosGenerales', [BusquedaController::class, 'buscarDepartamentosGeneral'])->name('buscar.departamentosGenerales');
        Route::get('/buscar-departamentoTickets', [BusquedaController::class, 'buscarDepartamentoTickets'])->name('buscar.departamentoTickets');

        // Busquedas por Modulo
        Route::get('/buscar-etiquetas-tecnologia', [BusquedaController::class, 'buscarEtiquetasTecnologia'])->name('buscar.etiquetas.tecnologia');
        Route::get('/buscar-etiquetas-mantenimiento', [BusquedaController::class, 'buscarEtiquetasMantenimiento'])->name('buscar.etiquetas.mantenimiento');
        Route::get('/buscar-etiquetas-huespedes', [BusquedaController::class, 'buscarEtiquetasHuesped'])->name('buscar.etiquetas.huespedes');

        // Visualizacion y Descargas
        Route::get('/{module}/{id}/visualizar', [GeneralController::class, 'visualizar'])->name('api.general.visualizar');
        Route::get('/lost-found/download-evidencia/{idmoduloLyf}/{filename}', [LostAndFoundController::class, 'downloadEvidencia'])->name('lost-found.downloadEvidencia');
        Route::get('/glitch/download-evidencia/{idmoduloGlitch}/{filename}', [GlitchController::class, 'downloadEvidencia'])->name('glitch.downloadEvidencia');
        Route::get('/mantenimiento/download-evidencia/{idmoduloMantenimiento}/{filename}', [MantenimientoController::class, 'downloadEvidencia'])->name('mantenimiento.downloadEvidencia');
        Route::get('/tecnologia/download-evidencia/{idModuloTi}/{filename}', [TecnologiaController::class, 'downloadEvidencia'])->name('tecnologia.downloadEvidencia');

        // Testing
        Route::get('/test', function () {
            return response()->json(['message' => 'Working']);
        });
    });

    // --- UTILS ---
    Route::post('/validar-codigo', [TicketController::class, 'validarCodigo']);
    Route::prefix('monitoring')->group(base_path('app/Http/Controllers/Api/Monitoring/MonitoringRoutes.php'));


    // --- MODULES ---

    // 1. TICKETS
    Route::prefix('tickets')->name('tickets.')->group(function () {
        Route::get('/', [TicketController::class, 'index'])->name('index');
        Route::post('/', [TicketController::class, 'store'])->name('store');
        Route::get('/crear', [TicketController::class, 'create'])->name('create');
        Route::post('/actualizar-estatus', [TicketController::class, 'actualizarEstatus'])->name('actualizarEstatus'); // Custom Action

        // Estadisticas & Export
        Route::get('/estadisticas', [TicketController::class, 'consultarEstadisticas'])->name('consultarEstadisticas');
        Route::get('/api/estadisticas', [TicketController::class, 'ticketsEstadisticas']);
        Route::get('/export-excel', [TicketController::class, 'exportExcel'])->name('exportExcel');

        // Actions
        Route::prefix('{idModuloTicket}')->group(function () {
            Route::get('/asignar-anfitrion', [TicketController::class, 'asignarAnfitrion'])->name('asignarAnfitrion');
            Route::get('/completar', [TicketController::class, 'completarTicket'])->name('completar');
            Route::get('/cerrar', [TicketController::class, 'cerrarTicket'])->name('cerrar');
        });

        // Store Actions
        Route::post('/asignar-anfitrion', [TicketController::class, 'asignarAnfitrionStore'])->name('asignarAnfitrionStore');
        Route::post('/completar', [TicketController::class, 'completarTicketStore'])->name('completarStore');
        Route::post('/cerrar', [TicketController::class, 'cerrarTicketStore'])->name('cerrarStore');

        // API
        Route::get('/api', [ModuleTicketsApiController::class, 'index']);
        Route::get('/api/mantenimiento', [ModuleTicketsApiController::class, 'manttoTickets']);
        Route::get('/api/tecnologia', [ModuleTicketsApiController::class, 'tecnologiaTickets']);
        Route::get('/api/statistics', [ModuleTicketsApiController::class, 'statistics']);
    });

    // 2. LOST & FOUND
    Route::prefix('lost-found')->name('lost-found.')->group(function () {
        Route::get('/', [LostAndFoundController::class, 'index'])->name('index');
        Route::post('/', [LostAndFoundController::class, 'store'])->name('store');
        Route::get('/crear', [LostAndFoundController::class, 'create'])->name('create');
        Route::post('/actualizar-estatus', [LostAndFoundController::class, 'actualizarEstatus'])->name('actualizarEstatus');

        Route::get('/{idModuloLyF}/actualizar-objeto', [LostAndFoundController::class, 'actualizarObjeto'])->name('actualizarObjeto');
        Route::post('/actualizar-objeto', [LostAndFoundController::class, 'actualizarObjetoStore'])->name('actualizarObjetoStore');

        // Files
        Route::get('/download-pdf/{idmoduloLyf}', [LostAndFoundController::class, 'downloadPdf'])->name('downloadPdf');
        Route::get('/evidencia/{id}', [LostAndFoundController::class, 'mostrarEvidencia'])->name('mostrarEvidencia');

        // Reports
        Route::get('/estadisticas', [LostAndFoundController::class, 'consultarEstadisticas'])->name('consultarEstadisticas');
        Route::get('/export-excel', [LostAndFoundController::class, 'exportExcel'])->name('exportExcel');
        Route::get('/export-pdf', [LostAndFoundController::class, 'exportPDF'])->name('exportPDF');

        Route::get('/api/tickets', [LostFoundApiController::class, 'index']);
    });

    // 3. GLITCH
    Route::prefix('glitch')->name('glitch.')->group(function () {
        Route::get('/', [GlitchController::class, 'index'])->name('index');
        Route::post('/', [GlitchController::class, 'store'])->name('store');
        Route::get('/crear', [GlitchController::class, 'create'])->name('create');
        Route::post('/actualizar-estatus', [GlitchController::class, 'actualizarEstatus'])->name('actualizarEstatus');

        Route::get('/{idModuloGlitch}/actualizar-glitch', [GlitchController::class, 'actualizarGlitch'])->name('actualizarGlitch');
        Route::post('/actualizar-glitch', [GlitchController::class, 'actualizarGlitchStore'])->name('actualizarGlitchStore');

        // Reports
        Route::get('/estadisticas', [GlitchController::class, 'consultarEstadisticas'])->name('consultarEstadisticas');
        Route::get('/api/estadisticas', [GlitchController::class, 'glitchEstadisticas']);
        Route::get('/export-excel', [GlitchController::class, 'exportExcel'])->name('exportExcel');
        Route::get('/api/tickets', [GlitchApiController::class, 'index']);
    });

    // 4. MANTENIMIENTO
    Route::prefix('mantenimiento')->name('mantenimiento.')->group(function () {
        Route::get('/', [MantenimientoController::class, 'index'])->name('index');
        Route::post('/', [MantenimientoController::class, 'store'])->name('store');
        Route::get('/crear', [MantenimientoController::class, 'create'])->name('create');
        Route::post('/actualizar-estatus', [MantenimientoController::class, 'actualizarEstatus'])->name('actualizarEstatus');

        // Reports
        Route::get('/estadisticas', [MantenimientoController::class, 'consultarEstadisticas'])->name('consultarEstadisticas');
        Route::get('/diagrama-gantt', [MantenimientoController::class, 'diagramaGantt'])->name('diagramaGantt');
        Route::get('/api/estadisticas', [MantenimientoController::class, 'mantenimientoEstadisticas']);
        Route::get('/export-excel', [MantenimientoController::class, 'exportExcel'])->name('exportExcel');
        // API Gantt Preventivo (Tickets del módulo interno)
        Route::get('/api/gantt/preventivo', [PreventivoGanttController::class, 'index'])->name('api.gantt.preventivo');

        // Actions
        Route::prefix('{idModuloMantenimiento}')->group(function () {
            Route::get('/asignar-anfitrion', [MantenimientoController::class, 'asignarAnfitrion'])->name('asignarAnfitrion');
            Route::get('/completar', [MantenimientoController::class, 'completarTicket'])->name('completar');
            Route::get('/cerrar', [MantenimientoController::class, 'cerrarTicket'])->name('cerrar');
            Route::get('/comentarios', [MantenimientoController::class, 'comentariosTicket'])->name('comentarios');
        });

        // Store Actions
        Route::post('/asignar-anfitrion', [MantenimientoController::class, 'asignarAnfitrionStore'])->name('asignarAnfitrionStore');
        Route::post('/completar', [MantenimientoController::class, 'completarTicketStore'])->name('completarStore');
        Route::post('/cerrar', [MantenimientoController::class, 'cerrarTicketStore'])->name('cerrarStore');
        Route::post('/comentarios', [MantenimientoController::class, 'comentariosTicketStore'])->name('comentariosStore');

        Route::get('/api/tickets', [ManttoTicketsApiController::class, 'index']);
        Route::get('/api/statistics', [ManttoTicketsApiController::class, 'statistics']);
    });

    // 5. TECNOLOGIA
    Route::prefix('tecnologia')->name('tecnologia.')->group(function () {
        Route::get('/', [TecnologiaController::class, 'index'])->name('index');
        Route::post('/', [TecnologiaController::class, 'store'])->name('store');
        Route::get('/crear', [TecnologiaController::class, 'create'])->name('create');
        Route::post('/actualizar-estatus', [TecnologiaController::class, 'actualizarEstatus'])->name('actualizarEstatus');
        Route::get('/diagrama-gantt', [TecnologiaController::class, 'diagramaGantt'])->name('diagramaGantt');

        // Reports
        Route::get('/estadisticas', [TecnologiaController::class, 'consultarEstadisticas'])->name('consultarEstadisticas');
        Route::get('/api/estadisticas', [TecnologiaController::class, 'tecnologiaEstadisticas']);
        Route::get('/export-excel', [TecnologiaController::class, 'exportExcel'])->name('exportExcel');
        Route::get('/api/gantt-preventivo', [TecnologiaController::class, 'apiGanttPreventivo'])->name('api.gantt.preventivo');

        // Actions
        Route::prefix('{idModuloTi}')->group(function () {
            Route::get('/asignar-anfitrion', [TecnologiaController::class, 'asignarAnfitrion'])->name('asignarAnfitrion');
            Route::get('/completar', [TecnologiaController::class, 'completarTicket'])->name('completar');
            Route::get('/cerrar', [TecnologiaController::class, 'cerrarTicket'])->name('cerrar');
        });

        // Store Actions
        Route::post('/asignar-anfitrion', [TecnologiaController::class, 'asignarAnfitrionStore'])->name('asignarAnfitrionStore');
        Route::post('/completar', [TecnologiaController::class, 'completarTicketStore'])->name('completarStore');
        Route::post('/cerrar', [TecnologiaController::class, 'cerrarTicketStore'])->name('cerrarStore');

        Route::get('/api/tickets', [TecnologiaApiController::class, 'index']);
        Route::get('/api/statistics', [TecnologiaApiController::class, 'statistics']);
    });
});


// --- ADMIN ROUTES (Master Only) ---
Route::middleware(['auth', 'role:Master'])->prefix('unidad')->name('unidad.')->group(function () {
    Route::get('/', [UnidadController::class, 'index'])->name('gestionar');
    Route::get('/create', [UnidadController::class, 'create'])->name('create');
    Route::post('/', [UnidadController::class, 'store'])->name('store');

    Route::prefix('{idUnidad}')->group(function () {
        Route::get('/edit', [UnidadController::class, 'edit'])->name('edit');
        Route::put('/', [UnidadController::class, 'update'])->name('update');
        Route::get('/confirm-delete', [UnidadController::class, 'confirmDelete'])->name('confirmDelete');
        Route::delete('/', [UnidadController::class, 'destroy'])->name('destroy');
    });
});


// --- ADMIN ROUTES (Master + Admin) ---
Route::middleware(['auth', 'role:Master|Administrador'])->group(function () {

    // USUARIOS
    Route::prefix('usuario')->name('usuario.')->group(function () {
        Route::get('/', [UsuarioController::class, 'index'])->name('gestionar');
        Route::get('/create', [UsuarioController::class, 'create'])->name('create');
        Route::post('/', [UsuarioController::class, 'store'])->name('store');

        Route::prefix('{idUsuario}')->group(function () {
            Route::get('/edit', [UsuarioController::class, 'edit'])->name('edit');
            Route::put('/', [UsuarioController::class, 'update'])->name('update');
            Route::get('/confirm-delete', [UsuarioController::class, 'confirmDelete'])->name('confirmDelete');
            Route::delete('/', [UsuarioController::class, 'destroy'])->name('destroy');
        });
    });

    // ETIQUETAS
    Route::prefix('etiqueta')->name('etiqueta.')->group(function () {
        Route::get('/', [EtiquetaController::class, 'index'])->name('gestionar');
        Route::get('/create', [EtiquetaController::class, 'create'])->name('create');
        Route::post('/', [EtiquetaController::class, 'store'])->name('store');

        Route::prefix('{idEtiqueta}')->group(function () {
            Route::get('/edit', [EtiquetaController::class, 'edit'])->name('edit');
            Route::put('/', [EtiquetaController::class, 'update'])->name('update');
            Route::get('/confirm-delete', [EtiquetaController::class, 'confirmDelete'])->name('confirmDelete');
            Route::delete('/', [EtiquetaController::class, 'destroy'])->name('destroy');
        });
    });

    // DEPARTAMENTOS
    Route::prefix('departamento')->name('departamento.')->group(function () {
        Route::get('/', [DepartamentoController::class, 'index'])->name('gestionar');
        Route::get('/create', [DepartamentoController::class, 'create'])->name('create');
        Route::post('/', [DepartamentoController::class, 'store'])->name('store');

        Route::prefix('{id_departamento}')->group(function () {
            Route::get('/edit', [DepartamentoController::class, 'edit'])->name('edit');
            Route::put('/', [DepartamentoController::class, 'update'])->name('update');
            Route::get('/confirm-delete', [DepartamentoController::class, 'confirmDelete'])->name('confirmDelete');
            Route::get('/validar-relacion', [DepartamentoController::class, 'validateRelaciones']); // Not nested ID
            Route::delete('/', [DepartamentoController::class, 'destroy'])->name('destroy');
        });

        // Fix for 'validar-relacion' taking an ID in original code? 
        // Original: Route::get('/{id_departamento}/validar-relacion', ...);
        // My group above nests it. I will keep it consistent.
        Route::get('/{id_departamento}/validar-relacion', [DepartamentoController::class, 'validateRelaciones']);
    });

    // PRESUPUESTOS
    Route::prefix('presupuesto')->name('presupuesto.')->group(function () {
        Route::get('/', [PresupuestoController::class, 'index'])->name('gestionar');
        Route::get('/create', [PresupuestoController::class, 'create'])->name('create');
        Route::post('/', [PresupuestoController::class, 'store'])->name('store');

        Route::prefix('{idPresupuesto}')->group(function () {
            Route::get('/edit', [PresupuestoController::class, 'edit'])->name('edit');
            Route::put('/', [PresupuestoController::class, 'update'])->name('update');
            Route::get('/confirm-delete', [PresupuestoController::class, 'confirmDelete'])->name('confirmDelete');
            Route::delete('/', [PresupuestoController::class, 'destroy'])->name('destroy');
        });
    });

    // AREA LUGAR
    Route::prefix('AreaLugar')->group(function () {
        Route::get('/', [AreaLugarController::class, 'index'])->name('AreaLugar.gestionar');

        // Areas
        Route::prefix('area')->name('Area.')->group(function () {
            Route::get('/create', [AreaLugarController::class, 'createArea'])->name('create');
            Route::post('/store', [AreaLugarController::class, 'storeArea'])->name('store');

            Route::prefix('{idArea}')->group(function () {
                Route::get('/edit', [AreaLugarController::class, 'editArea'])->name('edit');
                Route::put('/', [AreaLugarController::class, 'updateArea'])->name('update');
                Route::get('/confirm-delete', [AreaLugarController::class, 'confirmDeleteArea'])->name('confirmDelete');
            });
            Route::delete('/{idArea}/eliminar', [AreaLugarController::class, 'destroyArea'])->name('eliminar');
        });
        Route::get('/validate-area/{idArea}', [AreaLugarController::class, 'validarRelacionArea']);

        // Lugares (HL)
        Route::prefix('lugar')->name('HL.')->group(function () {
            Route::get('/create', [AreaLugarController::class, 'createHL'])->name('create');
            Route::post('/store', [AreaLugarController::class, 'storeHL'])->name('store');

            Route::prefix('{idHL}')->group(function () {
                Route::get('/edit', [AreaLugarController::class, 'editHL'])->name('edit');
                Route::put('/', [AreaLugarController::class, 'updateHL'])->name('update');
                Route::get('/confirm-delete', [AreaLugarController::class, 'confirmDeleteHL'])->name('confirmDelete');
                Route::delete('/', [AreaLugarController::class, 'destroyHL'])->name('destroy');
            });
        });
        Route::get('/validate-hl/{idHL}', [AreaLugarController::class, 'validarRelacionHL']);
    });
});
