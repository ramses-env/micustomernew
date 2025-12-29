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
        Schema::create('modulolostandfound', function (Blueprint $table) {
            $table->integer('idmoduloLyf')->primary();
            $table->string('folioLyf', 45)->nullable();
            $table->string('estatusLyf', 45)->nullable();
            $table->string('nombreObjetoLyf', 500)->nullable();
            $table->integer('valorObjetoLyf')->nullable();
            $table->string('telefonoAnfitrionLyf', 45)->nullable();
            $table->string('entregadoPorLyf', 45)->nullable();
            $table->string('destinatarioLyf', 45)->nullable();
            $table->date('fEntradaObjetoLyf')->nullable();
            $table->date('fSalidaObjetoLyf')->nullable();
            $table->string('nombreAnfitrionLyf', 45)->nullable();
            $table->string('evidenciaLyf', 45)->nullable();
            $table->integer('usuario_idUsuario');
            $table->integer('habitacionLugar_idHL');
            $table->date('fVencimientoObjetoLyf')->nullable();

            $table->foreign('usuario_idUsuario')->references('idUsuario')->on('usuario');
            $table->foreign('habitacionLugar_idHL')->references('idHL')->on('habitacionlugar');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('modulolostandfound');
    }
};
