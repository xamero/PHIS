<?php

namespace Database\Seeders;

use App\Models\MembershipStatus;
use Illuminate\Database\Seeder;

class MembershipStatusSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $statuses = [
            [
                'name' => 'Regular',
                'slug' => 'regular',
                'description' => 'Regular member with full privileges',
                'is_active' => true,
                'sort_order' => 1,
            ],
            [
                'name' => 'Associate',
                'slug' => 'associate',
                'description' => 'Associate member with limited privileges',
                'is_active' => true,
                'sort_order' => 2,
            ],
            [
                'name' => 'Honorary',
                'slug' => 'honorary',
                'description' => 'Honorary member recognized for contributions',
                'is_active' => true,
                'sort_order' => 3,
            ],
            [
                'name' => 'Temporary',
                'slug' => 'temporary',
                'description' => 'Temporary member pending full registration',
                'is_active' => true,
                'sort_order' => 4,
            ],
        ];

        foreach ($statuses as $status) {
            MembershipStatus::updateOrCreate(
                ['slug' => $status['slug']],
                $status
            );
        }
    }
}
