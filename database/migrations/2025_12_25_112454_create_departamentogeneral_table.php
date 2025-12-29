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
        Schema::create('departamentogeneral', function (Blueprint $table) {
            $table->integer('idDepartamentoGeneral')->primary();
            $table->integer('departamento_idDepartamento');
            $table->foreign('departamento_idDepartamento')->references('id_departamento')->on('departamentos');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('departamentogeneral');
    }
};
