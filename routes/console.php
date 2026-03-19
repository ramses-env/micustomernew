<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote')->hourly();

Artisan::command('tickets:archivar', function () {
    $updated = DB::table('moduloticket')
        ->whereNull('fTicketCerrado')
        ->update([
            'estatusTicket' => 'Cerrado',
            'fTicketCerrado' => now(),
        ]);
    $this->info("Tickets archivados: {$updated}");
})->purpose('Archiva en bloque los tickets abiertos (no destructivo)');

Artisan::command('tickets:clean {--force}', function () {
    $env = app()->environment();
    $isSafeEnv = app()->environment(['local', 'development', 'testing']);
    $force = (bool) $this->option('force');

    if (!$isSafeEnv && !$force) {
        $this->error("Bloqueado en APP_ENV={$env}. Usa --force bajo tu responsabilidad.");
        return 1;
    }

    DB::statement('TRUNCATE TABLE moduloticket');
    $this->info('Todos los tickets han sido eliminados de moduloticket.');
    return 0;
})->purpose('Borra todos los tickets (TRUNCATE). Restringido a entornos locales salvo --force');

Artisan::command('tickets:archivar-modulo {modulo*}', function () {
    $modulos = (array) $this->argument('modulo');
    $mods = array_map(fn ($m) => strtolower(trim($m)), $modulos);

    // Obtener IDs a partir del nombre de departamento (módulo)
    $ids = DB::table('moduloticket as mt')
        ->leftJoin('etiqueta as e', 'mt.etiqueta_idEtiqueta', '=', 'e.idEtiqueta')
        ->leftJoin('departamentoticket as dt', 'e.departamentoTicket_idDepartamento', '=', 'dt.idDepartamentoTicket')
        ->leftJoin('departamentos as d', 'dt.departamento_idDepartamento', '=', 'd.id_departamento')
        ->whereIn(DB::raw('LOWER(d.nombre_departamento)'), $mods)
        ->pluck('mt.idModuloTicket')
        ->all();

    if (empty($ids)) {
        $this->warn('No se encontraron tickets para los módulos especificados.');
        return 0;
    }

    $updated = DB::table('moduloticket')
        ->whereIn('idModuloTicket', $ids)
        ->update([
            'estatusTicket' => 'Cerrado',
            'fTicketCerrado' => now(),
        ]);

    $this->info("Tickets archivados para módulos [" . implode(', ', $modulos) . "]: {$updated}");
    return 0;
})->purpose('Archiva tickets por módulo(s) usando el nombre del departamento');

Artisan::command('tickets:clean-modulo {modulo*} {--force}', function () {
    $env = app()->environment();
    $isSafeEnv = app()->environment(['local', 'development', 'testing']);
    $force = (bool) $this->option('force');

    if (!$isSafeEnv && !$force) {
        $this->error("Bloqueado en APP_ENV={$env}. Usa --force bajo tu responsabilidad.");
        return 1;
    }

    $modulos = (array) $this->argument('modulo');
    $mods = array_map(fn ($m) => strtolower(trim($m)), $modulos);

    // Seleccionar IDs por módulos/departamentos
    $ids = DB::table('moduloticket as mt')
        ->leftJoin('etiqueta as e', 'mt.etiqueta_idEtiqueta', '=', 'e.idEtiqueta')
        ->leftJoin('departamentoticket as dt', 'e.departamentoTicket_idDepartamento', '=', 'dt.idDepartamentoTicket')
        ->leftJoin('departamentos as d', 'dt.departamento_idDepartamento', '=', 'd.id_departamento')
        ->whereIn(DB::raw('LOWER(d.nombre_departamento)'), $mods)
        ->pluck('mt.idModuloTicket')
        ->all();

    if (empty($ids)) {
        $this->warn('No se encontraron tickets para los módulos especificados.');
        return 0;
    }

    $deleted = DB::table('moduloticket')
        ->whereIn('idModuloTicket', $ids)
        ->delete();

    $this->info("Tickets eliminados para módulos [" . implode(', ', $modulos) . "]: {$deleted}");
    return 0;
})->purpose('Borra tickets por módulo(s) (DELETE por IDs). Restringido a entornos locales salvo --force');

Artisan::command('tickets:clean-all {--force}', function () {
    $env = app()->environment();
    $isSafeEnv = app()->environment(['local', 'development', 'testing']);
    $force = (bool) $this->option('force');

    if (!$isSafeEnv && !$force) {
        $this->error("Bloqueado en APP_ENV={$env}. Usa --force bajo tu responsabilidad.");
        return 1;
    }

    DB::statement('SET FOREIGN_KEY_CHECKS=0');
    $tables = ['moduloticket', 'estatustiempomantenimiento', 'seguimiento_mantenimiento', 'modulomantenimiento', 'moduloti'];
    foreach ($tables as $t) {
        if (Schema::hasTable($t)) {
            DB::statement("TRUNCATE TABLE {$t}");
            $this->info("Tabla truncada: {$t}");
        }
    }
    DB::statement('SET FOREIGN_KEY_CHECKS=1');
    return 0;
})->purpose('Borra TODOS los tickets (todas las tablas relacionadas). Restringido salvo --force');

Artisan::command('tickets:clean-seccion {--unidad=} {--area=} {--lugar=} {--force}', function () {
    $env = app()->environment();
    $isSafeEnv = app()->environment(['local', 'development', 'testing']);
    $force = (bool) $this->option('force');

    if (!$isSafeEnv && !$force) {
        $this->error("Bloqueado en APP_ENV={$env}. Usa --force bajo tu responsabilidad.");
        return 1;
    }

    $unidad = $this->option('unidad');
    $area = $this->option('area');
    $lugar = $this->option('lugar');

    if (!$unidad && !$area && !$lugar) {
        $this->error('Debes especificar al menos uno: --unidad, --area o --lugar');
        return 1;
    }

    $q = DB::table('moduloticket as mt')
        ->join('habitacionlugar as hl', 'mt.habitacionLugar_idHL', '=', 'hl.idHL')
        ->join('areas as a', 'hl.areas_idAreas', '=', 'a.idAreas')
        ->join('unidad as un', 'a.unidad_idUnidad', '=', 'un.idUnidad');

    if ($unidad) {
        $q->where(DB::raw('LOWER(un.nombreUnidad)'), '=', strtolower($unidad));
    }
    if ($area) {
        $q->where(DB::raw('LOWER(a.nombreArea)'), '=', strtolower($area));
    }
    if ($lugar) {
        $q->where(DB::raw('LOWER(hl.nombreHL)'), '=', strtolower($lugar));
    }

    $ids = $q->pluck('mt.idModuloTicket')->all();

    if (empty($ids)) {
        $this->warn('No se encontraron tickets para la sección especificada.');
        return 0;
    }

    $deleted = DB::table('moduloticket')->whereIn('idModuloTicket', $ids)->delete();
    $this->info("Tickets eliminados por sección: {$deleted}");
    return 0;
})->purpose('Borra tickets por sección: --unidad, --area o --lugar');

Artisan::command('tickets:clean-tipo {tipo*} {--force}', function () {
    $env = app()->environment();
    $isSafeEnv = app()->environment(['local', 'development', 'testing']);
    $force = (bool) $this->option('force');

    if (!$isSafeEnv && !$force) {
        $this->error("Bloqueado en APP_ENV={$env}. Usa --force bajo tu responsabilidad.");
        return 1;
    }
    $tipos = array_map(fn ($t) => strtolower($t), (array) $this->argument('tipo'));
    $deleted = DB::table('moduloticket')
        ->whereIn(DB::raw('LOWER(tipoTicket)'), $tipos)
        ->delete();
    $this->info("Tickets eliminados por tipo (" . implode(', ', $tipos) . "): {$deleted}");
    return 0;
})->purpose('Borra tickets por tipoTicket (p.ej., Correctivo/Preventivo)');

Artisan::command('tickets:clean-estado {estado*} {--force}', function () {
    $env = app()->environment();
    $isSafeEnv = app()->environment(['local', 'development', 'testing']);
    $force = (bool) $this->option('force');

    if (!$isSafeEnv && !$force) {
        $this->error("Bloqueado en APP_ENV={$env}. Usa --force bajo tu responsabilidad.");
        return 1;
    }
    $estados = array_map(fn ($e) => strtolower($e), (array) $this->argument('estado'));
    $deleted = DB::table('moduloticket')
        ->whereIn(DB::raw('LOWER(estatusTicket)'), $estados)
        ->delete();
    $this->info("Tickets eliminados por estado (" . implode(', ', $estados) . "): {$deleted}");
    return 0;
})->purpose('Borra tickets por estatusTicket');

Artisan::command('mantenimiento:clean {--clasificacion=} {--force}', function () {
    $env = app()->environment();
    $isSafeEnv = app()->environment(['local', 'development', 'testing']);
    $force = (bool) $this->option('force');

    if (!$isSafeEnv && !$force) {
        $this->error("Bloqueado en APP_ENV={$env}. Usa --force bajo tu responsabilidad.");
        return 1;
    }
    if (!Schema::hasTable('modulomantenimiento')) {
        $this->warn('La tabla modulomantenimiento no existe.');
        return 0;
    }
    $clas = $this->option('clasificacion');
    $idsQuery = DB::table('modulomantenimiento')->select('idModuloMantenimiento');
    if ($clas) {
        $idsQuery->where(DB::raw('LOWER(clasificacion)'), '=', strtolower($clas));
    }
    $ids = $idsQuery->pluck('idModuloMantenimiento')->all();
    if (empty($ids)) {
        $this->warn('No se encontraron mantenimientos para los criterios dados.');
        return 0;
    }
    DB::transaction(function () use ($ids) {
        if (Schema::hasTable('estatustiempomantenimiento')) {
            DB::table('estatustiempomantenimiento')->whereIn('idModuloMantenimiento', $ids)->delete();
        }
        if (Schema::hasTable('seguimiento_mantenimiento')) {
            DB::table('seguimiento_mantenimiento')->whereIn('idModuloMantenimiento', $ids)->delete();
        }
        DB::table('modulomantenimiento')->whereIn('idModuloMantenimiento', $ids)->delete();
    });
    $this->info("Mantenimientos eliminados" . ($clas ? " (clasificación {$clas})" : "") . ": " . count($ids));
    return 0;
})->purpose('Borra tickets de mantenimiento internos/externos (usar --clasificacion=Interno|Externo)');

Artisan::command('ti:clean {--force}', function () {
    $env = app()->environment();
    $isSafeEnv = app()->environment(['local', 'development', 'testing']);
    $force = (bool) $this->option('force');

    if (!$isSafeEnv && !$force) {
        $this->error("Bloqueado en APP_ENV={$env}. Usa --force bajo tu responsabilidad.");
        return 1;
    }
    if (!Schema::hasTable('moduloti')) {
        $this->warn('La tabla moduloti no existe.');
        return 0;
    }
    DB::statement('TRUNCATE TABLE moduloti');
    $this->info('Todos los tickets de TI han sido eliminados (moduloti).');
    return 0;
})->purpose('Borra todos los tickets internos de Tecnología (tabla moduloti)');
