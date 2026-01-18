<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class Household extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'household_number',
        'housing_unit_id',
        'representative_id',
        'address',
        'notes',
    ];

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

    public function representative(): BelongsTo
    {
        return $this->belongsTo(Member::class, 'representative_id');
    }

    public function housingUnit(): BelongsTo
    {
        return $this->belongsTo(HousingUnit::class);
    }
}
