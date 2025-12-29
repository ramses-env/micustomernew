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
        Schema::create('moduloti', function (Blueprint $table) {
            $table->integer('idModuloTi')->primary();
            $table->string('folioTi', 45)->nullable();
            $table->string('estatusTi', 45)->nullable();
            $table->string('prioridadTi', 45)->nullable();
            $table->dateTime('fCreacionTi')->nullable();
            $table->dateTime('fCompromisoTi')->nullable();
            $table->binary('evidenciaTi')->nullable();
            $table->string('usuarioAsignadoTi', 45)->nullable();
            $table->string('comentarioTi', 200)->nullable();
            $table->integer('usuario_idUsuario');
            $table->integer('etiqueta_idEtiqueta');
            $table->integer('habitacionLugar_idHL');
            $table->string('tiempoProduccionTi', 45)->nullable();
            $table->dateTime('fCompletadoTi')->nullable();
            $table->string('estatusPrevioTi', 45)->nullable();
            $table->string('comentarioFinalTi', 200)->nullable();
            $table->string('tipo', 30)->nullable();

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
        Schema::dropIfExists('moduloti');
    }
};
