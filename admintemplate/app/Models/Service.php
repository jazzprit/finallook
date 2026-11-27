<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Service extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'name',
        'slug',
        'duration_minutes',
        'price',
        'buffer_minutes',
        'description',
        'photo',
        'display_order',
        'status',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'duration_minutes' => 'integer',
        'price' => 'decimal:2',
        'buffer_minutes' => 'integer',
        'display_order' => 'integer',
    ];

    public function masters()
    {
        return $this->belongsToMany(User::class, 'master_services', 'service_id', 'master_id')
                    ->withPivot('status')
                    ->withTimestamps();
    }

    public function appointmentServices()
    {
        return $this->hasMany(AppointmentService::class);
    }
}
