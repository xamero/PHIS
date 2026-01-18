<?php

namespace App\Http\Requests;

use App\Models\Household;
use App\Models\MembershipStatus;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreMemberRequest extends FormRequest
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
            'first_name' => ['required', 'string', 'max:255'],
            'middle_name' => ['nullable', 'string', 'max:255'],
            'last_name' => ['required', 'string', 'max:255'],
            'suffix' => ['nullable', 'string', 'max:50'],
            'date_of_birth' => ['nullable', 'date', 'before:today'],
            'age' => ['nullable', 'integer', 'min:0', 'max:150'],
            'household_id' => ['required', 'exists:'.Household::class.',id'],
            'membership_status_id' => ['required', 'exists:'.MembershipStatus::class.',id'],
            'permanent_address' => ['nullable', 'string', 'max:500'],
            'present_address' => ['nullable', 'string', 'max:500'],
            'occupation' => ['nullable', 'string', 'max:255'],
            'estimated_income' => ['nullable', 'numeric', 'min:0', 'max:999999999.99'],
            'health_information' => ['nullable', 'string', 'max:1000'],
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
            'first_name.required' => 'First name is required.',
            'last_name.required' => 'Last name is required.',
            'date_of_birth.before' => 'Date of birth must be in the past.',
            'household_id.required' => 'Please select a household.',
            'household_id.exists' => 'The selected household does not exist.',
            'membership_status_id.required' => 'Please select a membership status.',
            'membership_status_id.exists' => 'The selected membership status does not exist.',
        ];
    }
}
