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
        Schema::create('unidades_usuario', function (Blueprint $table) {
            $table->integer('id_unidad_usuario')->primary();
            $table->integer('unidad_id')->nullable();
            $table->integer('usuario_id')->nullable();
            $table->foreign('unidad_id')->references('idUnidad')->on('unidad');
            $table->foreign('usuario_id')->references('idUsuario')->on('usuario');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('unidades_usuario');
    }
};
