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
        Schema::create('moduloglitch', function (Blueprint $table) {
            $table->integer('idModuloGlitch')->primary();
            $table->string('folioGlitch', 45)->nullable();
            $table->string('estatusGlitch', 45)->nullable();
            $table->string('nombreHuespedGlitch', 45)->nullable();
            $table->string('habitacionHuespedGlitch', 45)->nullable();
            $table->dateTime('llegadaHuespedGlitch')->nullable();
            $table->dateTime('salidaHuespedGlitch')->nullable();
            $table->string('descripcionGlitch', 1000)->nullable();
            $table->string('solucionGlitch', 1000)->nullable();
            $table->double('costosGlitch')->nullable();
            $table->double('ingresosGlitch')->nullable();
            $table->double('balanceGlitch')->nullable();
            $table->string('evidenciaGlitch', 200)->nullable();
            $table->string('anfitrionGlitch', 45)->nullable();
            $table->dateTime('fcreacionGlitch')->nullable();
            $table->dateTime('fcierreGlitch')->nullable();
            $table->integer('usuario_idUsuario');
            $table->integer('habitacionLugar_idHL');

            $table->foreign('usuario_idUsuario')->references('idUsuario')->on('usuario');
            $table->foreign('habitacionLugar_idHL')->references('idHL')->on('habitacionlugar');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('moduloglitch');
    }
};
