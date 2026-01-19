<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Get existing columns
        $existingColumns = array_column(DB::select('DESCRIBE housing_units'), 'Field');

        Schema::table('housing_units', function (Blueprint $table) use ($existingColumns) {
            // Only add missing fields
            if (! in_array('tenure_status', $existingColumns)) {
                $table->enum('tenure_status', ['owned', 'rented', 'rent_free', 'squatter'])->nullable()->after('cooking_fuel');
            }
            if (! in_array('monthly_rent', $existingColumns)) {
                $table->decimal('monthly_rent', 10, 2)->nullable()->after('tenure_status');
            }
        });

        // Add indexes separately
        Schema::table('housing_units', function (Blueprint $table) {
            $indexes = array_column(DB::select('SHOW INDEXES FROM housing_units'), 'Key_name');

            if (Schema::hasColumn('housing_units', 'roof_material') && ! in_array('housing_units_roof_material_index', $indexes)) {
                $table->index('roof_material');
            }
            if (Schema::hasColumn('housing_units', 'wall_material') && ! in_array('housing_units_wall_material_index', $indexes)) {
                $table->index('wall_material');
            }
            if (Schema::hasColumn('housing_units', 'state_of_repair') && ! in_array('housing_units_state_of_repair_index', $indexes)) {
                $table->index('state_of_repair');
            }
            if (Schema::hasColumn('housing_units', 'main_water_source') && ! in_array('housing_units_main_water_source_index', $indexes)) {
                $table->index('main_water_source');
            }
            if (Schema::hasColumn('housing_units', 'tenure_status') && ! in_array('housing_units_tenure_status_index', $indexes)) {
                $table->index('tenure_status');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('housing_units', function (Blueprint $table) {
            $indexes = array_column(DB::select('SHOW INDEXES FROM housing_units'), 'Key_name');

            if (in_array('housing_units_roof_material_index', $indexes)) {
                $table->dropIndex(['roof_material']);
            }
            if (in_array('housing_units_wall_material_index', $indexes)) {
                $table->dropIndex(['wall_material']);
            }
            if (in_array('housing_units_state_of_repair_index', $indexes)) {
                $table->dropIndex(['state_of_repair']);
            }
            if (in_array('housing_units_main_water_source_index', $indexes)) {
                $table->dropIndex(['main_water_source']);
            }
            if (in_array('housing_units_tenure_status_index', $indexes)) {
                $table->dropIndex(['tenure_status']);
            }

            if (Schema::hasColumn('housing_units', 'tenure_status')) {
                $table->dropColumn('tenure_status');
            }
            if (Schema::hasColumn('housing_units', 'monthly_rent')) {
                $table->dropColumn('monthly_rent');
            }
        });
    }
};
