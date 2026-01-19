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
        // Add new fields to households (only if they don't exist)
        Schema::table('households', function (Blueprint $table) {
            // Water Supply
            if (! Schema::hasColumn('households', 'main_water_source')) {
                $table->string('main_water_source')->nullable()->after('water_provider');
            }
            if (! Schema::hasColumn('households', 'drinking_water_source')) {
                $table->string('drinking_water_source')->nullable()->after('main_water_source');
            }
            if (! Schema::hasColumn('households', 'laundry_water_source')) {
                $table->string('laundry_water_source')->nullable()->after('drinking_water_source');
            }

            // Fuel
            if (! Schema::hasColumn('households', 'lighting_fuel')) {
                $table->string('lighting_fuel')->nullable()->after('laundry_water_source');
            }
            if (! Schema::hasColumn('households', 'cooking_fuel')) {
                $table->string('cooking_fuel')->nullable()->after('lighting_fuel');
            }

            // Tenure & Acquisition (tenure_status and monthly_rent already exist)
            if (! Schema::hasColumn('households', 'housing_acquisition')) {
                $table->string('housing_acquisition')->nullable()->after('monthly_rent');
            }
            if (! Schema::hasColumn('households', 'financing_source')) {
                $table->string('financing_source')->nullable()->after('housing_acquisition');
            }
            if (! Schema::hasColumn('households', 'lot_tenure_status')) {
                $table->string('lot_tenure_status')->nullable()->after('financing_source');
            }
            if (! Schema::hasColumn('households', 'land_ownership')) {
                $table->string('land_ownership')->nullable()->after('lot_tenure_status');
            }

            // Facilities
            if (! Schema::hasColumn('households', 'toilet_facility_type')) {
                $table->string('toilet_facility_type')->nullable()->after('land_ownership');
            }
            if (! Schema::hasColumn('households', 'garbage_disposal_method')) {
                $table->string('garbage_disposal_method')->nullable()->after('toilet_facility_type');
            }

            // Household Conveniences
            if (! Schema::hasColumn('households', 'household_conveniences')) {
                $table->json('household_conveniences')->nullable()->after('garbage_disposal_method');
            }

            // Language
            if (! Schema::hasColumn('households', 'language_spoken')) {
                $table->string('language_spoken')->nullable()->after('household_conveniences');
            }
        });

        // Migrate data from housing_units to households
        // For each household, copy data from its housing unit
        DB::statement('
            UPDATE households h
            INNER JOIN housing_units hu ON h.housing_unit_id = hu.id
            SET
                h.main_water_source = hu.main_water_source,
                h.drinking_water_source = hu.drinking_water_source,
                h.laundry_water_source = hu.laundry_water_source,
                h.lighting_fuel = hu.lighting_fuel,
                h.cooking_fuel = hu.cooking_fuel,
                h.housing_acquisition = hu.housing_acquisition,
                h.financing_source = hu.financing_source,
                h.lot_tenure_status = hu.lot_tenure_status,
                h.land_ownership = hu.land_ownership,
                h.toilet_facility_type = hu.toilet_facility_type,
                h.garbage_disposal_method = hu.garbage_disposal_method,
                h.household_conveniences = hu.household_conveniences,
                h.language_spoken = hu.language_spoken
            WHERE h.housing_unit_id IS NOT NULL
        ');

        // Update tenure_status and monthly_rent if they are null in households but exist in housing_units
        DB::statement('
            UPDATE households h
            INNER JOIN housing_units hu ON h.housing_unit_id = hu.id
            SET
                h.tenure_status = COALESCE(h.tenure_status, hu.tenure_status),
                h.monthly_rent = COALESCE(h.monthly_rent, hu.monthly_rent)
            WHERE h.housing_unit_id IS NOT NULL
                AND (h.tenure_status IS NULL OR h.monthly_rent IS NULL)
        ');

        // Remove fields from housing_units
        Schema::table('housing_units', function (Blueprint $table) {
            $columnsToDrop = [
                'main_water_source',
                'drinking_water_source',
                'laundry_water_source',
                'lighting_fuel',
                'cooking_fuel',
                'housing_acquisition',
                'financing_source',
                'lot_tenure_status',
                'land_ownership',
                'toilet_facility_type',
                'garbage_disposal_method',
                'household_conveniences',
                'language_spoken',
            ];

            foreach ($columnsToDrop as $column) {
                if (Schema::hasColumn('housing_units', $column)) {
                    $table->dropColumn($column);
                }
            }

            // Drop tenure_status and monthly_rent from housing_units (they should stay in households)
            if (Schema::hasColumn('housing_units', 'tenure_status')) {
                $indexes = array_column(DB::select('SHOW INDEXES FROM housing_units'), 'Key_name');
                if (in_array('housing_units_tenure_status_index', $indexes)) {
                    $table->dropIndex(['tenure_status']);
                }
                $table->dropColumn('tenure_status');
            }
            if (Schema::hasColumn('housing_units', 'monthly_rent')) {
                $table->dropColumn('monthly_rent');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Re-add fields to housing_units
        Schema::table('housing_units', function (Blueprint $table) {
            if (! Schema::hasColumn('housing_units', 'main_water_source')) {
                $table->string('main_water_source')->nullable();
            }
            if (! Schema::hasColumn('housing_units', 'drinking_water_source')) {
                $table->string('drinking_water_source')->nullable();
            }
            if (! Schema::hasColumn('housing_units', 'laundry_water_source')) {
                $table->string('laundry_water_source')->nullable();
            }
            if (! Schema::hasColumn('housing_units', 'lighting_fuel')) {
                $table->string('lighting_fuel')->nullable();
            }
            if (! Schema::hasColumn('housing_units', 'cooking_fuel')) {
                $table->string('cooking_fuel')->nullable();
            }
            if (! Schema::hasColumn('housing_units', 'tenure_status')) {
                $table->enum('tenure_status', ['owned', 'rented', 'rent_free', 'squatter'])->nullable();
                $table->index('tenure_status');
            }
            if (! Schema::hasColumn('housing_units', 'monthly_rent')) {
                $table->decimal('monthly_rent', 10, 2)->nullable();
            }
            if (! Schema::hasColumn('housing_units', 'housing_acquisition')) {
                $table->string('housing_acquisition')->nullable();
            }
            if (! Schema::hasColumn('housing_units', 'financing_source')) {
                $table->string('financing_source')->nullable();
            }
            if (! Schema::hasColumn('housing_units', 'lot_tenure_status')) {
                $table->string('lot_tenure_status')->nullable();
            }
            if (! Schema::hasColumn('housing_units', 'land_ownership')) {
                $table->string('land_ownership')->nullable();
            }
            if (! Schema::hasColumn('housing_units', 'toilet_facility_type')) {
                $table->string('toilet_facility_type')->nullable();
            }
            if (! Schema::hasColumn('housing_units', 'garbage_disposal_method')) {
                $table->string('garbage_disposal_method')->nullable();
            }
            if (! Schema::hasColumn('housing_units', 'household_conveniences')) {
                $table->json('household_conveniences')->nullable();
            }
            if (! Schema::hasColumn('housing_units', 'language_spoken')) {
                $table->string('language_spoken')->nullable();
            }
        });

        // Migrate data back (aggregate from households to housing_units - use first household's data)
        DB::statement('
            UPDATE housing_units hu
            INNER JOIN (
                SELECT housing_unit_id,
                    MAX(main_water_source) as main_water_source,
                    MAX(drinking_water_source) as drinking_water_source,
                    MAX(laundry_water_source) as laundry_water_source,
                    MAX(lighting_fuel) as lighting_fuel,
                    MAX(cooking_fuel) as cooking_fuel,
                    MAX(housing_acquisition) as housing_acquisition,
                    MAX(financing_source) as financing_source,
                    MAX(lot_tenure_status) as lot_tenure_status,
                    MAX(land_ownership) as land_ownership,
                    MAX(toilet_facility_type) as toilet_facility_type,
                    MAX(garbage_disposal_method) as garbage_disposal_method,
                    MAX(household_conveniences) as household_conveniences,
                    MAX(language_spoken) as language_spoken
                FROM households
                WHERE housing_unit_id IS NOT NULL
                GROUP BY housing_unit_id
            ) h ON hu.id = h.housing_unit_id
            SET
                hu.main_water_source = h.main_water_source,
                hu.drinking_water_source = h.drinking_water_source,
                hu.laundry_water_source = h.laundry_water_source,
                hu.lighting_fuel = h.lighting_fuel,
                hu.cooking_fuel = h.cooking_fuel,
                hu.housing_acquisition = h.housing_acquisition,
                hu.financing_source = h.financing_source,
                hu.lot_tenure_status = h.lot_tenure_status,
                hu.land_ownership = h.land_ownership,
                hu.toilet_facility_type = h.toilet_facility_type,
                hu.garbage_disposal_method = h.garbage_disposal_method,
                hu.household_conveniences = h.household_conveniences,
                hu.language_spoken = h.language_spoken
        ');

        // Remove fields from households
        Schema::table('households', function (Blueprint $table) {
            $columnsToDrop = [
                'main_water_source',
                'drinking_water_source',
                'laundry_water_source',
                'lighting_fuel',
                'cooking_fuel',
                'housing_acquisition',
                'financing_source',
                'lot_tenure_status',
                'land_ownership',
                'toilet_facility_type',
                'garbage_disposal_method',
                'household_conveniences',
                'language_spoken',
            ];

            foreach ($columnsToDrop as $column) {
                if (Schema::hasColumn('households', $column)) {
                    $table->dropColumn($column);
                }
            }
        });
    }
};
