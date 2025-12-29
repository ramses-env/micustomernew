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
        Schema::create('presupuestoglitch', function (Blueprint $table) {
            $table->integer('idPresupuestoGlitch')->primary();
            $table->string('mesPresupuestoGlitch', 45)->nullable();
            $table->double('cantidadPresupuestoGlitch')->nullable();
            $table->integer('unidad_idUnidad');
            $table->year('añoPresupuestoGlitch')->nullable();
            $table->foreign('unidad_idUnidad')->references('idUnidad')->on('unidad');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('presupuestoglitch');
    }
};
