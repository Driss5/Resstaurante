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
        Schema::create('commandes_food', function (Blueprint $table) {
            $table->id();
            $table->string('nameFood');
            $table->decimal('prix', 8, 2);
            $table->decimal('total', 8, 2);
            $table->integer('quantity')->default(1);
            $table->unsignedBigInteger('commande_info_id');
            $table->foreign('commande_info_id')->references('id')->on('commandes_infos')->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('commandes_food');
    }
};
