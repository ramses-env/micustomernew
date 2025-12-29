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
        Schema::create('habitacionlugar', function (Blueprint $table) {
            $table->integer('idHL')->primary();
            $table->string('nombreHL', 100)->nullable();
            $table->integer('areas_idAreas');
            $table->foreign('areas_idAreas')->references('idAreas')->on('areas');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('habitacionlugar');
    }
};
