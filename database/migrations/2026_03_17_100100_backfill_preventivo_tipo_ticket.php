<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('moduloticket')) {
            DB::table('moduloticket')
                ->whereNotNull('fecha_programada')
                ->where(function ($q) {
                    $q->whereNull('tipoTicket')->orWhere('tipoTicket', '!=', 'Preventivo');
                })
                ->update(['tipoTicket' => 'Preventivo']);
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('moduloticket')) {
            DB::table('moduloticket')
                ->whereNotNull('fecha_programada')
                ->where('tipoTicket', 'Preventivo')
                ->update(['tipoTicket' => 'Correctivo']);
        }
    }
};

