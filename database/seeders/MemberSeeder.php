<?php

namespace Database\Seeders;

use App\Models\Household;
use App\Models\Member;
use App\Models\MembershipStatus;
use Illuminate\Database\Seeder;

class MemberSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $households = Household::all();
        $statuses = MembershipStatus::all();

        if ($households->isEmpty() || $statuses->isEmpty()) {
            return;
        }

        foreach ($households as $household) {
            $memberCount = rand(1, 5);

            $members = Member::factory()
                ->count($memberCount)
                ->state([
                    'household_id' => $household->id,
                    'membership_status_id' => $statuses->random()->id,
                ])
                ->withDateOfBirth()
                ->create();

            if ($members->isNotEmpty()) {
                $household->update([
                    'representative_id' => $members->first()->id,
                ]);
            }
        }

        $households = Household::all();
        $statuses = MembershipStatus::all();

        if ($households->isNotEmpty() && $statuses->isNotEmpty()) {
            Member::factory()
                ->count(20)
                ->state([
                    'household_id' => $households->random()->id,
                    'membership_status_id' => $statuses->random()->id,
                ])
                ->withAllFields()
                ->create();
        }
    }
}
