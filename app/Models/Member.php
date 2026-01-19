<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Member extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'member_number',
        'first_name',
        'middle_name',
        'last_name',
        'suffix',
        'date_of_birth',
        'age',
        'household_id',
        'membership_status_id',
        'occupation',
        'health_information',
        // Contact Information
        'phone',
        'email',
        'emergency_contact_name',
        'emergency_contact_phone',
        'emergency_contact_relationship',
        // Personal Information
        'gender',
        'civil_status',
        'nationality',
        'religion',
        // Education
        'educational_attainment',
        // Employment
        'employer',
        'work_address',
        'employment_status',
        // Health
        'blood_type',
        'disabilities',
        'medical_conditions',
        // Government IDs
        'sss_number',
        'tin_number',
        'philhealth_number',
        'pagibig_number',
    ];

    protected function casts(): array
    {
        return [
            'date_of_birth' => 'date',
            'age' => 'integer',
        ];
    }

    protected static function booted(): void
    {
        static::creating(function (Member $member) {
            if (empty($member->member_number)) {
                $member->member_number = self::generateMemberNumber();
            }
            $member->calculateAge();
        });

        static::updating(function (Member $member) {
            $member->calculateAge();
        });
    }

    public static function generateMemberNumber(): string
    {
        $prefix = 'MEM';
        $year = now()->format('Y');
        $lastNumber = self::whereYear('created_at', $year)
            ->orderBy('id', 'desc')
            ->value('id') ?? 0;

        $nextNumber = str_pad((string) ($lastNumber + 1), 6, '0', STR_PAD_LEFT);

        return "{$prefix}-{$year}-{$nextNumber}";
    }

    public function calculateAge(): void
    {
        if ($this->date_of_birth) {
            $this->age = Carbon::parse($this->date_of_birth)->age;
        }
    }

    public function getFullNameAttribute(): string
    {
        $name = trim("{$this->first_name} {$this->middle_name} {$this->last_name}");
        if ($this->suffix) {
            $name .= ", {$this->suffix}";
        }

        return $name;
    }

    /**
     * Get the member's age group based on their age
     */
    public function getAgeGroup(): ?AgeGroup
    {
        if ($this->age === null) {
            return null;
        }

        return AgeGroup::where('is_active', true)
            ->where(function ($query) {
                $query->where(function ($q) {
                    $q->whereNull('min_age')->orWhere('min_age', '<=', $this->age);
                })
                    ->where(function ($q) {
                        $q->whereNull('max_age')->orWhere('max_age', '>=', $this->age);
                    });
            })
            ->orderBy('sort_order')
            ->first();
    }

    /**
     * Calculate profile completeness percentage
     */
    public function getProfileCompletenessAttribute(): int
    {
        $requiredFields = [
            'first_name' => ! empty($this->first_name),
            'last_name' => ! empty($this->last_name),
            'date_of_birth' => ! empty($this->date_of_birth),
            'household_id' => ! empty($this->household_id),
            'membership_status_id' => ! empty($this->membership_status_id),
        ];

        $optionalFields = [
            'phone' => ! empty($this->phone),
            'email' => ! empty($this->email),
            'gender' => ! empty($this->gender),
            'civil_status' => ! empty($this->civil_status),
            'occupation' => ! empty($this->occupation),
            'educational_attainment' => ! empty($this->educational_attainment),
            'employment_status' => ! empty($this->employment_status),
            'blood_type' => ! empty($this->blood_type),
            'emergency_contact_name' => ! empty($this->emergency_contact_name),
            'emergency_contact_phone' => ! empty($this->emergency_contact_phone),
        ];

        $requiredFilled = count(array_filter($requiredFields));
        $optionalFilled = count(array_filter($optionalFields));

        // Required fields are weighted 60%, optional fields 40%
        $requiredScore = ($requiredFilled / count($requiredFields)) * 60;
        $optionalScore = ($optionalFilled / count($optionalFields)) * 40;

        return (int) round($requiredScore + $optionalScore);
    }

    public function household(): BelongsTo
    {
        return $this->belongsTo(Household::class);
    }

    public function membershipStatus(): BelongsTo
    {
        return $this->belongsTo(MembershipStatus::class);
    }

    public function auditLogs(): MorphMany
    {
        return $this->morphMany(AuditLog::class, 'model');
    }
}
