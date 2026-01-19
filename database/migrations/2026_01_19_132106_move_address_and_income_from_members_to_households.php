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
        // Add new fields to households
        Schema::table('households', function (Blueprint $table) {
            $table->string('permanent_address')->nullable()->after('address');
            $table->string('present_address')->nullable()->after('permanent_address');
            $table->decimal('total_household_income', 15, 2)->nullable()->after('present_address');
        });

        // Migrate data from members to households (aggregate by household)
        $households = DB::table('households')->get();

        foreach ($households as $household) {
            $member = DB::table('members')
                ->where('household_id', $household->id)
                ->whereNotNull('permanent_address')
                ->where('permanent_address', '!=', '')
                ->first();

            if ($member) {
                DB::table('households')
                    ->where('id', $household->id)
                    ->update(['permanent_address' => $member->permanent_address]);
            }

            $member = DB::table('members')
                ->where('household_id', $household->id)
                ->whereNotNull('present_address')
                ->where('present_address', '!=', '')
                ->first();

            if ($member) {
                DB::table('households')
                    ->where('id', $household->id)
                    ->update(['present_address' => $member->present_address]);
            }

            $totalIncome = DB::table('members')
                ->where('household_id', $household->id)
                ->whereNotNull('estimated_income')
                ->sum('estimated_income');

            if ($totalIncome) {
                DB::table('households')
                    ->where('id', $household->id)
                    ->update(['total_household_income' => $totalIncome]);
            }
        }

        // Remove fields from members
        Schema::table('members', function (Blueprint $table) {
            $table->dropColumn(['permanent_address', 'present_address', 'estimated_income']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Add fields back to members
        Schema::table('members', function (Blueprint $table) {
            $table->string('permanent_address')->nullable()->after('membership_status_id');
            $table->string('present_address')->nullable()->after('permanent_address');
            $table->decimal('estimated_income', 15, 2)->nullable()->after('present_address');
        });

        // Migrate data back from households to members
        $households = DB::table('households')->get();

        foreach ($households as $household) {
            DB::table('members')
                ->where('household_id', $household->id)
                ->update([
                    'permanent_address' => $household->permanent_address,
                    'present_address' => $household->present_address,
                    'estimated_income' => null,
                ]);
        }

        // Remove fields from households
        Schema::table('households', function (Blueprint $table) {
            $table->dropColumn(['permanent_address', 'present_address', 'total_household_income']);
        });
    }
};
