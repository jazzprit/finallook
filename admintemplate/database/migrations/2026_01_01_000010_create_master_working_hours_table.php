<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('master_working_hours', function (Blueprint $table) {
            $table->id();
            $table->foreignId('master_id')->constrained('users')->onDelete('cascade');
            $table->unsignedSmallInteger('day_of_week'); // 0=Sunday, 1=Monday, ..., 6=Saturday
            $table->boolean('is_working')->default(true);
            $table->time('opening_time')->default('09:00:00');
            $table->time('closing_time')->default('18:00:00');
            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();
            $table->timestamps();

            $table->unique(['master_id', 'day_of_week']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('master_working_hours');
    }
};
