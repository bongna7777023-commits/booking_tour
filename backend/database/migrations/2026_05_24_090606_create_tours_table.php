<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tours', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('image');
            $table->string('type');
            $table->string('destination');
            $table->decimal('price', 10, 2);
            $table->string('duration');
            $table->integer('reviews_count')->default(0);
            $table->decimal('rating', 3, 1)->default(0);
            $table->string('tag');
            $table->text('description');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tours');
    }
};
