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
        Schema::create('usuario', function (Blueprint $table) {
            $table->integer('idUsuario')->primary();
            $table->string('nombreUsuario', 45)->nullable();
            $table->string('apPaternoUsuario', 45)->nullable();
            $table->string('apMaternoUsuario', 45)->nullable();
            $table->string('userUsuario', 45)->nullable();
            $table->string('contraseñaUsuario', 100)->nullable();
            $table->integer('codigoUsuario')->nullable();
            $table->integer('departamentoGeneral_idDepartamentoGeneral');
            $table->integer('roles_idRol');
            $table->foreign('departamentoGeneral_idDepartamentoGeneral')->references('idDepartamentoGeneral')->on('departamentogeneral');
            $table->foreign('roles_idRol')->references('idRol')->on('roles');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('usuario');
    }
};
