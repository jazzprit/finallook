<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('store_days', function (Blueprint $table) {
            $table->id();
            $table->string('owner_type'); // STORE, MASTER
            $table->foreignId('owner_id')->nullable()->constrained('users')->onDelete('cascade');
            $table->string('type'); // SINGLE, MULTIPLE
            $table->date('from_date');
            $table->date('to_date');
            $table->text('description')->nullable();
            $table->string('status')->default('Active'); // Active, Inactive
            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('store_days');
    }
};
