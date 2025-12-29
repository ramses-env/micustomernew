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
        Schema::create('estatustiempomantenimiento', function (Blueprint $table) {
            $table->integer('idestatusTiempoMantenimiento')->primary();
            $table->dateTime('fCreacionPendienteMantenimiento')->nullable();
            $table->dateTime('fProgresoMantenimiento')->nullable();
            $table->dateTime('fCompletadoMantenimiento')->nullable();
            $table->dateTime('fRetrasadoMantenimiento')->nullable();
            $table->dateTime('fCerradoMantenimiento')->nullable();
            $table->string('tiempoActividad', 45)->nullable();
            $table->integer('idModuloMantenimiento');

            $table->foreign('idModuloMantenimiento')->references('idModuloMantenimiento')->on('modulomantenimiento');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('estatustiempomantenimiento');
    }
};
