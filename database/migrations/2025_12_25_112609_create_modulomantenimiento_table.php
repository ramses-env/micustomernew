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
        Schema::create('modulomantenimiento', function (Blueprint $table) {
            $table->integer('idModuloMantenimiento')->primary();
            $table->string('folioMantenimiento', 45)->nullable();
            $table->string('estatusMantenimiento', 45)->nullable();
            $table->string('prioridadMantenimiento', 45)->nullable();
            $table->dateTime('fCreacionMantenimiento')->nullable();
            $table->dateTime('fCompromisoMantenimiento')->nullable();
            $table->string('evidenciaMantenimiento', 200)->nullable();
            $table->string('usuarioAsignadoMantenimiento', 45)->nullable();
            $table->integer('usuario_idUsuario');
            $table->integer('etiqueta_idEtiqueta');
            $table->integer('habitacionLugar_idHL');
            $table->string('comentarioMantenimiento', 200)->nullable();
            $table->string('comentarioFinalMantenimiento', 200)->nullable();
            $table->string('tipo', 50);

            $table->foreign('usuario_idUsuario')->references('idUsuario')->on('usuario');
            $table->foreign('etiqueta_idEtiqueta')->references('idEtiqueta')->on('etiqueta');
            $table->foreign('habitacionLugar_idHL')->references('idHL')->on('habitacionlugar');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('modulomantenimiento');
    }
};
