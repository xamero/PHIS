<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class HousingUnit extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'house_number',
        'address',
        'description',
        // Type of Building/House
        'property_type',
        // Construction Materials
        'roof_material',
        'wall_material',
        // State of Repair
        'state_of_repair',
        // Year Built & Floor Area
        'year_built',
        'floor_area_sqm',
    ];

    protected function casts(): array
    {
        return [
            'year_built' => 'integer',
            'floor_area_sqm' => 'decimal:2',
        ];
    }

    public function households(): HasMany
    {
        return $this->hasMany(Household::class);
    }
}
