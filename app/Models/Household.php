<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Household extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'household_number',
        'housing_unit_id',
        'household_head_id',
        'representative_id',
        'address',
        'notes',
        // Address Information (moved from members)
        'permanent_address',
        'present_address',
        'total_household_income',
        // Household Information
        'number_of_dependents',
        'household_type',
        // Utilities
        'has_electricity',
        'has_water',
        'has_internet',
        'electricity_provider',
        'water_provider',
        // Housing Conditions
        'housing_condition',
        'number_of_rooms',
        'tenure_status',
        'monthly_rent',
        // Water Supply
        'main_water_source',
        'drinking_water_source',
        'laundry_water_source',
        // Fuel
        'lighting_fuel',
        'cooking_fuel',
        // Tenure & Acquisition
        'housing_acquisition',
        'financing_source',
        'lot_tenure_status',
        'land_ownership',
        // Facilities
        'toilet_facility_type',
        'garbage_disposal_method',
        // Household Conveniences
        'household_conveniences',
        // Language
        'language_spoken',
        // Additional Notes
        'additional_notes',
    ];

    protected function casts(): array
    {
        return [
            'total_household_income' => 'decimal:2',
            'number_of_dependents' => 'integer',
            'has_electricity' => 'boolean',
            'has_water' => 'boolean',
            'has_internet' => 'boolean',
            'number_of_rooms' => 'integer',
            'monthly_rent' => 'decimal:2',
            'household_conveniences' => 'array',
        ];
    }

    protected static function booted(): void
    {
        static::creating(function (Household $household) {
            if (empty($household->household_number)) {
                $household->household_number = self::generateHouseholdNumber();
            }
        });
    }

    public static function generateHouseholdNumber(): string
    {
        $prefix = 'HH';
        $year = now()->format('Y');
        $lastHousehold = self::whereYear('created_at', $year)
            ->orderBy('id', 'desc')
            ->first();

        if ($lastHousehold && preg_match('/-(\d+)$/', $lastHousehold->household_number, $matches)) {
            $nextNumber = (int) $matches[1] + 1;
        } else {
            $nextNumber = 1;
        }

        $nextNumberStr = str_pad((string) $nextNumber, 5, '0', STR_PAD_LEFT);

        return "{$prefix}-{$year}-{$nextNumberStr}";
    }

    public function members(): HasMany
    {
        return $this->hasMany(Member::class);
    }

    public function householdHead(): BelongsTo
    {
        return $this->belongsTo(Member::class, 'household_head_id');
    }

    public function representative(): BelongsTo
    {
        return $this->belongsTo(Member::class, 'representative_id');
    }

    public function housingUnit(): BelongsTo
    {
        return $this->belongsTo(HousingUnit::class);
    }
}
