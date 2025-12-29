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
        // Indexes for ModuloTicket
        Schema::table('moduloticket', function (Blueprint $table) {
            $table->index('estatusTicket');
            $table->index('fCreacionTicket');
            $table->index('fecha_programada');
            // Foreign keys usually have indexes, but ensuring they are covered for composite lookups if needed
            // $table->index('etiqueta_idEtiqueta'); // Already likely indexed by FK
            // $table->index('habitacionLugar_idHL'); // Already likely indexed by FK
        });

        // Indexes for ModuloMantenimiento
        Schema::table('modulomantenimiento', function (Blueprint $table) {
            $table->index('estatusMantenimiento');
            $table->index('fCreacionMantenimiento');
            $table->index('prioridadMantenimiento');
        });

        // Indexes for structural tables to speed up JOINS
        // Check if indexes exist before adding to avoid errors if FKs already created them, 
        // but explicit indexes with custom names are safer if unsure. 
        // We will try to add generic indexes on the foreign key columns just in case.

        Schema::table('habitacionlugar', function (Blueprint $table) {
            $table->index('areas_idAreas');
        });

        Schema::table('areas', function (Blueprint $table) {
            $table->index('unidad_idUnidad');
        });

        Schema::table('etiqueta', function (Blueprint $table) {
            $table->index('departamentoTicket_idDepartamento');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('moduloticket', function (Blueprint $table) {
            $table->dropIndex(['estatusTicket']);
            $table->dropIndex(['fCreacionTicket']);
            $table->dropIndex(['fecha_programada']);
        });

        Schema::table('modulomantenimiento', function (Blueprint $table) {
            $table->dropIndex(['estatusMantenimiento']);
            $table->dropIndex(['fCreacionMantenimiento']);
            $table->dropIndex(['prioridadMantenimiento']);
        });

        Schema::table('habitacionlugar', function (Blueprint $table) {
            $table->dropIndex(['areas_idAreas']);
        });

        Schema::table('areas', function (Blueprint $table) {
            $table->dropIndex(['unidad_idUnidad']);
        });

        Schema::table('etiqueta', function (Blueprint $table) {
            $table->dropIndex(['departamentoTicket_idDepartamento']);
        });
    }
};
