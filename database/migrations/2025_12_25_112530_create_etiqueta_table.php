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
        Schema::create('etiqueta', function (Blueprint $table) {
            $table->integer('idEtiqueta')->primary();
            $table->string('nombreEtiqueta', 150)->nullable();
            $table->integer('tiempoEtiqueta')->nullable();
            $table->string('categoriaEtiqueta', 45)->nullable();
            $table->integer('departamentoTicket_idDepartamento');
            $table->foreign('departamentoTicket_idDepartamento')->references('idDepartamentoTicket')->on('departamentoticket');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('etiqueta');
    }
};
