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
        Schema::create('departamentos', function (Blueprint $table) {
            $table->integer('id_departamento')->primary();
            $table->string('nombre_departamento', 100)->nullable();
            $table->integer('unidad_idUnidad')->nullable();
            $table->foreign('unidad_idUnidad')->references('idUnidad')->on('unidad');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('departamentos');
    }
};
