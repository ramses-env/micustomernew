<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('modulomantenimiento', function (Blueprint $table) {
            if (!Schema::hasColumn('modulomantenimiento', 'clasificacion')) {
                $table->string('clasificacion', 20)->default('Interno')->after('tipo');
            }
            if (!Schema::hasColumn('modulomantenimiento', 'tipoActividad')) {
                $table->string('tipoActividad', 100)->nullable()->after('clasificacion');
            }
            if (!Schema::hasColumn('modulomantenimiento', 'costoMXN')) {
                $table->decimal('costoMXN', 10, 2)->nullable()->after('tipoActividad');
            }
        });
    }

    public function down(): void
    {
        Schema::table('modulomantenimiento', function (Blueprint $table) {
            if (Schema::hasColumn('modulomantenimiento', 'clasificacion')) {
                $table->dropColumn('clasificacion');
            }
            if (Schema::hasColumn('modulomantenimiento', 'tipoActividad')) {
                $table->dropColumn('tipoActividad');
            }
            if (Schema::hasColumn('modulomantenimiento', 'costoMXN')) {
                $table->dropColumn('costoMXN');
            }
        });
    }
};
