<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateHousingUnitRequest extends FormRequest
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
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'house_number' => [
                'required',
                'string',
                'max:100',
                Rule::unique('housing_units', 'house_number')->ignore($this->route('housing-unit')),
            ],
            'address' => ['nullable', 'string', 'max:500'],
            'description' => ['nullable', 'string', 'max:1000'],
            // Type of Building/House
            'property_type' => ['nullable', 'string', 'max:100'],
            // Construction Materials
            'roof_material' => ['nullable', 'string', 'max:100'],
            'wall_material' => ['nullable', 'string', 'max:100'],
            // State of Repair
            'state_of_repair' => ['nullable', Rule::in(['excellent', 'good', 'fair', 'poor', 'dilapidated'])],
            // Year Built & Floor Area
            'year_built' => ['nullable', 'integer', 'min:1800', 'max:'.now()->year],
            'floor_area_sqm' => ['nullable', 'numeric', 'min:0', 'max:999999.99'],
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
            'house_number.required' => 'The house number field is required.',
            'house_number.unique' => 'This house number already exists.',
        ];
    }
}
