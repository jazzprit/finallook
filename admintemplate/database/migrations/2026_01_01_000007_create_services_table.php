<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->integer('duration_minutes'); // Duration in minutes
            $table->decimal('price', 10, 2); // Decimal price
            $table->integer('buffer_minutes')->default(0);
            $table->text('description')->nullable();
            $table->string('photo')->nullable();
            $table->integer('display_order')->default(0);
            $table->string('status')->default('Active'); // Active, Inactive
            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('services');
    }
};
