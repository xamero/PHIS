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
        Schema::table('housing_units', function (Blueprint $table) {
            // Property Type & Classification
            $table->enum('property_type', ['single_family', 'multi_family', 'apartment', 'duplex', 'townhouse', 'condominium', 'other'])->nullable()->after('description');
            $table->enum('property_status', ['occupied', 'vacant', 'under_construction', 'for_rent', 'for_sale', 'maintenance'])->nullable()->after('property_type');

            // Building Specifications
            $table->integer('number_of_floors')->nullable()->after('property_status');
            $table->integer('total_units')->nullable()->after('number_of_floors');
            $table->integer('year_built')->nullable()->after('total_units');
            $table->decimal('lot_size_sqm', 10, 2)->nullable()->after('year_built');
            $table->decimal('floor_area_sqm', 10, 2)->nullable()->after('lot_size_sqm');
            $table->integer('number_of_rooms')->nullable()->after('floor_area_sqm');
            $table->integer('number_of_bathrooms')->nullable()->after('number_of_rooms');

            // Ownership Information
            $table->string('owner_name')->nullable()->after('number_of_bathrooms');
            $table->string('owner_contact')->nullable()->after('owner_name');
            $table->string('owner_email')->nullable()->after('owner_contact');
            $table->enum('ownership_type', ['owned', 'rented', 'government', 'cooperative', 'other'])->nullable()->after('owner_email');

            // Location Details
            $table->string('barangay')->nullable()->after('ownership_type');
            $table->string('city')->nullable()->after('barangay');
            $table->string('province')->nullable()->after('city');
            $table->string('postal_code')->nullable()->after('province');
            $table->decimal('latitude', 10, 8)->nullable()->after('postal_code');
            $table->decimal('longitude', 11, 8)->nullable()->after('latitude');
            $table->text('landmarks')->nullable()->after('longitude');
            $table->text('nearby_facilities')->nullable()->after('landmarks');

            // Utilities & Infrastructure
            $table->boolean('has_water_supply')->default(false)->after('nearby_facilities');
            $table->boolean('has_electricity')->default(false)->after('has_water_supply');
            $table->boolean('has_internet')->default(false)->after('has_electricity');
            $table->boolean('has_sewage_system')->default(false)->after('has_internet');
            $table->boolean('has_garbage_collection')->default(false)->after('has_sewage_system');
            $table->string('water_provider')->nullable()->after('has_garbage_collection');
            $table->string('electricity_provider')->nullable()->after('water_provider');
            $table->string('internet_provider')->nullable()->after('electricity_provider');

            // Property Condition
            $table->enum('property_condition', ['excellent', 'good', 'fair', 'poor', 'dilapidated'])->nullable()->after('internet_provider');
            $table->date('last_maintenance_date')->nullable()->after('property_condition');
            $table->text('maintenance_notes')->nullable()->after('last_maintenance_date');

            // Additional Information
            $table->text('additional_notes')->nullable()->after('maintenance_notes');

            // Indexes
            $table->index('property_type');
            $table->index('property_status');
            $table->index('ownership_type');
            $table->index('property_condition');
            $table->index('barangay');
            $table->index('city');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('housing_units', function (Blueprint $table) {
            $table->dropIndex(['property_type']);
            $table->dropIndex(['property_status']);
            $table->dropIndex(['ownership_type']);
            $table->dropIndex(['property_condition']);
            $table->dropIndex(['barangay']);
            $table->dropIndex(['city']);

            $table->dropColumn([
                'property_type',
                'property_status',
                'number_of_floors',
                'total_units',
                'year_built',
                'lot_size_sqm',
                'floor_area_sqm',
                'number_of_rooms',
                'number_of_bathrooms',
                'owner_name',
                'owner_contact',
                'owner_email',
                'ownership_type',
                'barangay',
                'city',
                'province',
                'postal_code',
                'latitude',
                'longitude',
                'landmarks',
                'nearby_facilities',
                'has_water_supply',
                'has_electricity',
                'has_internet',
                'has_sewage_system',
                'has_garbage_collection',
                'water_provider',
                'electricity_provider',
                'internet_provider',
                'property_condition',
                'last_maintenance_date',
                'maintenance_notes',
                'additional_notes',
            ]);
        });
    }
};
