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
        Schema::create('moduloticket', function (Blueprint $table) {
            $table->integer('idModuloTicket')->primary();
            $table->string('folioTicket', 45)->nullable();
            $table->string('nombreHuespedTicket', 45)->nullable();
            $table->dateTime('llegadaHuespedTicket')->nullable();
            $table->dateTime('salidaHuespedTicket')->nullable();
            $table->string('prioridadTicket', 45)->nullable();
            $table->string('estatusTicket', 45)->nullable();
            $table->string('estatusPrevio', 100)->nullable();
            $table->string('usuarioAsignadoTicket', 45)->nullable();
            $table->dateTime('fCreacionTicket')->nullable();
            $table->integer('etiqueta_idEtiqueta');
            $table->integer('usuario_idUsuario');
            $table->integer('habitacionLugar_idHL');
            $table->string('tiempoProduccionTicket', 45)->nullable();
            $table->dateTime('fTicketCompletado')->nullable();
            $table->string('descripcionTicket', 200)->nullable();
            $table->string('comentarioFinalTicket', 200)->nullable();
            $table->dateTime('fecha_programada')->nullable();
            $table->string('comentarioCierreTicket', 200)->nullable();
            $table->dateTime('fTicketEnProgreso')->nullable();
            $table->dateTime('fTicketCerrado')->nullable();

            $table->foreign('etiqueta_idEtiqueta')->references('idEtiqueta')->on('etiqueta');
            $table->foreign('usuario_idUsuario')->references('idUsuario')->on('usuario');
            $table->foreign('habitacionLugar_idHL')->references('idHL')->on('habitacionlugar');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('moduloticket');
    }
};
