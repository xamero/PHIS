<?php

namespace App\Http\Requests;

use App\Models\Household;
use App\Models\MembershipStatus;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateMemberRequest extends FormRequest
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
            'occupation' => ['nullable', 'string', 'max:255'],
            'health_information' => ['nullable', 'string', 'max:1000'],
            // Contact Information
            'phone' => ['nullable', 'string', 'max:20'],
            'email' => ['nullable', 'email', 'max:255'],
            'emergency_contact_name' => ['nullable', 'string', 'max:255'],
            'emergency_contact_phone' => ['nullable', 'string', 'max:20'],
            'emergency_contact_relationship' => ['nullable', 'string', 'max:100'],
            // Personal Information
            'gender' => ['nullable', Rule::in(['male', 'female', 'other', 'prefer_not_to_say'])],
            'civil_status' => ['nullable', Rule::in(['single', 'married', 'widowed', 'divorced', 'separated'])],
            'nationality' => ['nullable', 'string', 'max:100'],
            'religion' => ['nullable', 'string', 'max:100'],
            // Education
            'educational_attainment' => ['nullable', 'string', 'max:255'],
            // Employment
            'employer' => ['nullable', 'string', 'max:255'],
            'work_address' => ['nullable', 'string', 'max:500'],
            'employment_status' => ['nullable', Rule::in(['employed', 'unemployed', 'self_employed', 'student', 'retired', 'housewife'])],
            // Health
            'blood_type' => ['nullable', 'string', 'max:10'],
            'disabilities' => ['nullable', 'string', 'max:1000'],
            'medical_conditions' => ['nullable', 'string', 'max:1000'],
            // Government IDs
            'sss_number' => ['nullable', 'string', 'max:20'],
            'tin_number' => ['nullable', 'string', 'max:20'],
            'philhealth_number' => ['nullable', 'string', 'max:20'],
            'pagibig_number' => ['nullable', 'string', 'max:20'],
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
