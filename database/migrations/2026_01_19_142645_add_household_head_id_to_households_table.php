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
            $table->foreignId('household_head_id')->nullable()->after('representative_id')->constrained('members')->nullOnDelete();
            $table->index('household_head_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('households', function (Blueprint $table) {
            $table->dropForeign(['household_head_id']);
            $table->dropIndex(['household_head_id']);
            $table->dropColumn('household_head_id');
        });
    }
};
