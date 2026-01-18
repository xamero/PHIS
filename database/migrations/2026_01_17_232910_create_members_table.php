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
        Schema::create('members', function (Blueprint $table) {
            $table->id();
            $table->string('member_number')->unique();
            $table->string('first_name');
            $table->string('middle_name')->nullable();
            $table->string('last_name');
            $table->string('suffix')->nullable();
            $table->date('date_of_birth')->nullable();
            $table->integer('age')->nullable();
            $table->foreignId('household_id')->constrained('households')->cascadeOnDelete();
            $table->foreignId('membership_status_id')->constrained('membership_statuses')->restrictOnDelete();
            $table->string('permanent_address')->nullable();
            $table->string('present_address')->nullable();
            $table->string('occupation')->nullable();
            $table->decimal('estimated_income', 15, 2)->nullable();
            $table->text('health_information')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index('member_number');
            $table->index('household_id');
            $table->index('membership_status_id');
            $table->index(['first_name', 'last_name']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('members');
    }
};
