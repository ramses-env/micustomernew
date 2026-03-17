<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('moduloticket', function (Blueprint $table) {
            if (Schema::hasColumn('moduloticket', 'tipoTicket')) {
                $table->index('tipoTicket');
                if (Schema::hasColumn('moduloticket', 'fecha_programada')) {
                    $table->index(['tipoTicket', 'fecha_programada']);
                }
            }
        });
    }

    public function down(): void
    {
        Schema::table('moduloticket', function (Blueprint $table) {
            if (Schema::hasColumn('moduloticket', 'tipoTicket')) {
                $table->dropIndex(['tipoTicket']);
                if (Schema::hasColumn('moduloticket', 'fecha_programada')) {
                    $table->dropIndex(['tipoTicket', 'fecha_programada']);
                }
            }
        });
    }
};

