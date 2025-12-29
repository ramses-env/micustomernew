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
        Schema::create('seguimiento_mantenimiento', function (Blueprint $table) {
            $table->integer('seguimiento_id')->primary();
            $table->string('comentario', 500)->nullable();
            $table->string('evidenciaseguimiento', 255)->nullable();
            $table->dateTime('fechaseguimiento');
            $table->integer('idModuloMantenimiento')->nullable();
            $table->string('anfitrionseguimiento', 80);

            $table->foreign('idModuloMantenimiento')->references('idModuloMantenimiento')->on('modulomantenimiento');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('seguimiento_mantenimiento');
    }
};
