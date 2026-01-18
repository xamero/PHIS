<?php

namespace Database\Seeders;

use App\Models\AgeGroup;
use Illuminate\Database\Seeder;

class AgeGroupSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $ageGroups = [
            [
                'name' => 'Child',
                'slug' => 'child',
                'min_age' => 0,
                'max_age' => 12,
                'description' => 'Children aged 0-12 years',
                'is_active' => true,
                'sort_order' => 1,
            ],
            [
                'name' => 'Youth',
                'slug' => 'youth',
                'min_age' => 13,
                'max_age' => 17,
                'description' => 'Youth aged 13-17 years',
                'is_active' => true,
                'sort_order' => 2,
            ],
            [
                'name' => 'Adult',
                'slug' => 'adult',
                'min_age' => 18,
                'max_age' => 59,
                'description' => 'Adults aged 18-59 years',
                'is_active' => true,
                'sort_order' => 3,
            ],
            [
                'name' => 'Senior',
                'slug' => 'senior',
                'min_age' => 60,
                'max_age' => null,
                'description' => 'Seniors aged 60 years and above',
                'is_active' => true,
                'sort_order' => 4,
            ],
        ];

        foreach ($ageGroups as $group) {
            AgeGroup::updateOrCreate(
                ['slug' => $group['slug']],
                $group
            );
        }
    }
}
