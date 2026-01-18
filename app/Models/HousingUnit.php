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
    ];

    public function households(): HasMany
    {
        return $this->hasMany(Household::class);
    }
}
