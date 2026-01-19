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
        Schema::table('households', function (Blueprint $table) {
            // Household Information
            $table->integer('number_of_dependents')->nullable()->after('total_household_income');
            $table->enum('household_type', ['single', 'nuclear', 'extended', 'other'])->nullable()->after('number_of_dependents');

            // Utilities
            $table->boolean('has_electricity')->default(false)->after('household_type');
            $table->boolean('has_water')->default(false)->after('has_electricity');
            $table->boolean('has_internet')->default(false)->after('has_water');
            $table->string('electricity_provider')->nullable()->after('has_internet');
            $table->string('water_provider')->nullable()->after('electricity_provider');

            // Housing Conditions
            $table->enum('housing_condition', ['excellent', 'good', 'fair', 'poor', 'dilapidated'])->nullable()->after('water_provider');
            $table->integer('number_of_rooms')->nullable()->after('housing_condition');
            $table->enum('tenure_status', ['owned', 'rented', 'rent_free', 'squatter'])->nullable()->after('number_of_rooms');
            $table->decimal('monthly_rent', 10, 2)->nullable()->after('tenure_status');

            // Additional Notes
            $table->text('additional_notes')->nullable()->after('notes');

            // Indexes
            $table->index('household_type');
            $table->index('housing_condition');
            $table->index('tenure_status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('households', function (Blueprint $table) {
            $table->dropIndex(['household_type']);
            $table->dropIndex(['housing_condition']);
            $table->dropIndex(['tenure_status']);

            $table->dropColumn([
                'number_of_dependents',
                'household_type',
                'has_electricity',
                'has_water',
                'has_internet',
                'electricity_provider',
                'water_provider',
                'housing_condition',
                'number_of_rooms',
                'tenure_status',
                'monthly_rent',
                'additional_notes',
            ]);
        });
    }
};
