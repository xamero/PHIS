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
        Schema::table('members', function (Blueprint $table) {
            // Contact Information
            $table->string('phone')->nullable()->after('health_information');
            $table->string('email')->nullable()->after('phone');
            $table->string('emergency_contact_name')->nullable()->after('email');
            $table->string('emergency_contact_phone')->nullable()->after('emergency_contact_name');
            $table->string('emergency_contact_relationship')->nullable()->after('emergency_contact_phone');

            // Personal Information
            $table->enum('gender', ['male', 'female', 'other', 'prefer_not_to_say'])->nullable()->after('date_of_birth');
            $table->enum('civil_status', ['single', 'married', 'widowed', 'divorced', 'separated'])->nullable()->after('gender');
            $table->string('nationality')->nullable()->after('civil_status');
            $table->string('religion')->nullable()->after('nationality');

            // Education
            $table->string('educational_attainment')->nullable()->after('occupation');

            // Employment
            $table->string('employer')->nullable()->after('educational_attainment');
            $table->string('work_address')->nullable()->after('employer');
            $table->enum('employment_status', ['employed', 'unemployed', 'self_employed', 'student', 'retired', 'housewife'])->nullable()->after('work_address');

            // Health
            $table->string('blood_type')->nullable()->after('health_information');
            $table->text('disabilities')->nullable()->after('blood_type');
            $table->text('medical_conditions')->nullable()->after('disabilities');

            // Government IDs
            $table->string('sss_number')->nullable()->after('medical_conditions');
            $table->string('tin_number')->nullable()->after('sss_number');
            $table->string('philhealth_number')->nullable()->after('tin_number');
            $table->string('pagibig_number')->nullable()->after('philhealth_number');

            // Indexes
            $table->index('phone');
            $table->index('email');
            $table->index('gender');
            $table->index('civil_status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('members', function (Blueprint $table) {
            $table->dropIndex(['phone']);
            $table->dropIndex(['email']);
            $table->dropIndex(['gender']);
            $table->dropIndex(['civil_status']);

            $table->dropColumn([
                'phone',
                'email',
                'emergency_contact_name',
                'emergency_contact_phone',
                'emergency_contact_relationship',
                'gender',
                'civil_status',
                'nationality',
                'religion',
                'educational_attainment',
                'employer',
                'work_address',
                'employment_status',
                'blood_type',
                'disabilities',
                'medical_conditions',
                'sss_number',
                'tin_number',
                'philhealth_number',
                'pagibig_number',
            ]);
        });
    }
};
