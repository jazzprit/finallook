<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MasterWorkingHour extends Model
{
    use HasFactory;

    protected $fillable = [
        'master_id',
        'day_of_week',
        'is_working',
        'opening_time',
        'closing_time',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'is_working' => 'boolean',
        'day_of_week' => 'integer',
    ];

    public function master()
    {
        return $this->belongsTo(User::class, 'master_id');
    }
}
