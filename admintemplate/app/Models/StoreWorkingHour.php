<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class StoreWorkingHour extends Model
{
    use HasFactory;

    protected $fillable = [
        'day_of_week',
        'is_open',
        'opening_time',
        'closing_time',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'is_open' => 'boolean',
        'day_of_week' => 'integer',
    ];
}
