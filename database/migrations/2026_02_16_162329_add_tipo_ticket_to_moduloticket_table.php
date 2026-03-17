<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('moduloticket', function (Blueprint $table) {
            if (!Schema::hasColumn('moduloticket', 'tipoTicket')) {
                $table->string('tipoTicket')->default('Correctivo')->after('estatusTicket');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('moduloticket', function (Blueprint $table) {
            if (Schema::hasColumn('moduloticket', 'tipoTicket')) {
                $table->dropColumn('tipoTicket');
            }
        });
    }
};
