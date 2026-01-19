<?php

namespace App\Http\Requests;

use App\Models\HousingUnit;
use App\Models\Member;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateHouseholdRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user()?->canManage() ?? false;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'housing_unit_id' => ['required', 'exists:'.HousingUnit::class.',id'],
            'address' => ['nullable', 'string', 'max:500'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'household_head_id' => ['required', 'exists:'.Member::class.',id'],
            'representative_id' => ['nullable', 'exists:'.Member::class.',id'],
            // Address Information (moved from members)
            'permanent_address' => ['nullable', 'string', 'max:500'],
            'present_address' => ['nullable', 'string', 'max:500'],
            'total_household_income' => ['nullable', 'numeric', 'min:0', 'max:999999999.99'],
            // Household Information
            'number_of_dependents' => ['nullable', 'integer', 'min:0'],
            'household_type' => ['nullable', Rule::in(['single', 'nuclear', 'extended', 'other'])],
            // Utilities
            'has_electricity' => ['nullable', 'boolean'],
            'has_water' => ['nullable', 'boolean'],
            'has_internet' => ['nullable', 'boolean'],
            'electricity_provider' => ['nullable', 'string', 'max:255'],
            'water_provider' => ['nullable', 'string', 'max:255'],
            // Housing Conditions
            'housing_condition' => ['nullable', Rule::in(['excellent', 'good', 'fair', 'poor', 'dilapidated'])],
            'number_of_rooms' => ['nullable', 'integer', 'min:0'],
            'tenure_status' => ['nullable', Rule::in(['owned', 'rented', 'rent_free', 'squatter'])],
            'monthly_rent' => ['nullable', 'numeric', 'min:0', 'max:999999.99'],
            // Water Supply
            'main_water_source' => ['nullable', 'string', 'max:100'],
            'drinking_water_source' => ['nullable', 'string', 'max:100'],
            'laundry_water_source' => ['nullable', 'string', 'max:100'],
            // Fuel
            'lighting_fuel' => ['nullable', 'string', 'max:100'],
            'cooking_fuel' => ['nullable', 'string', 'max:100'],
            // Tenure & Acquisition
            'housing_acquisition' => ['nullable', 'string', 'max:100'],
            'financing_source' => ['nullable', 'string', 'max:100'],
            'lot_tenure_status' => ['nullable', 'string', 'max:100'],
            'land_ownership' => ['nullable', 'string', 'max:100'],
            // Facilities
            'toilet_facility_type' => ['nullable', 'string', 'max:100'],
            'garbage_disposal_method' => ['nullable', 'string', 'max:100'],
            // Household Conveniences
            'household_conveniences' => ['nullable', 'array'],
            'household_conveniences.*' => ['string', 'max:100'],
            // Language
            'language_spoken' => ['nullable', 'string', 'max:100'],
            // Additional Notes
            'additional_notes' => ['nullable', 'string', 'max:2000'],
        ];
    }

    /**
     * Get custom messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'housing_unit_id.required' => 'Please select a housing unit.',
            'housing_unit_id.exists' => 'The selected housing unit does not exist.',
            'household_head_id.required' => 'Please select a household head.',
            'household_head_id.exists' => 'The selected household head does not exist.',
            'representative_id.exists' => 'The selected representative does not exist.',
        ];
    }
}
