<?php

namespace Database\Factories;

use App\Models\Household;
use App\Models\Member;
use App\Models\MembershipStatus;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Member>
 */
class MemberFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'first_name' => $this->faker->firstName(),
            'middle_name' => $this->faker->optional()->firstName(),
            'last_name' => $this->faker->lastName(),
            'suffix' => $this->faker->optional()->randomElement(['Jr.', 'Sr.', 'II', 'III', 'IV']),
            'date_of_birth' => $this->faker->optional()->date('Y-m-d', '-18 years'),
            'age' => null,
            'household_id' => Household::factory(),
            'permanent_address' => $this->faker->optional()->address(),
            'present_address' => $this->faker->optional()->address(),
            'occupation' => $this->faker->optional()->jobTitle(),
            'estimated_income' => $this->faker->optional()->randomFloat(2, 10000, 500000),
            'health_information' => $this->faker->optional()->sentence(),
        ];
    }

    public function withDateOfBirth(): static
    {
        return $this->state(fn (array $attributes) => [
            'date_of_birth' => $this->faker->date('Y-m-d', '-10 years'),
        ]);
    }

    public function withAllFields(): static
    {
        return $this->state(fn (array $attributes) => [
            'date_of_birth' => $this->faker->date('Y-m-d', '-20 years'),
            'permanent_address' => $this->faker->address(),
            'present_address' => $this->faker->address(),
            'occupation' => $this->faker->jobTitle(),
            'estimated_income' => $this->faker->randomFloat(2, 10000, 500000),
            'health_information' => $this->faker->sentence(),
        ]);
    }
}
