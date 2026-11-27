<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable, SoftDeletes;

    protected $fillable = [
        'role_id',
        'first_name',
        'last_name',
        'email',
        'phone',
        'password',
        'photo',
        'status',
        'last_login_at',
        'created_by',
        'updated_by',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $appends = [
        'full_name',
    ];

    protected function casts(): array
    {
        return [
            'password' => 'hashed',
            'last_login_at' => 'datetime',
        ];
    }

    public function getFullNameAttribute(): string
    {
        return "{$this->first_name} {$this->last_name}";
    }

    public function role()
    {
        return $this->belongsTo(Role::class);
    }

    public function masterProfile()
    {
        return $this->hasOne(MasterProfile::class, 'user_id');
    }

    public function assignedServices()
    {
        return $this->belongsToMany(Service::class, 'master_services', 'master_id', 'service_id')
                    ->withPivot('status')
                    ->withTimestamps();
    }

    public function workingHours()
    {
        return $this->hasMany(MasterWorkingHour::class, 'master_id');
    }

    public function storeDays()
    {
        return $this->hasMany(StoreDay::class, 'owner_id')->where('owner_type', 'MASTER');
    }

    public function appointments()
    {
        return $this->hasMany(Appointment::class, 'master_id');
    }

    public function hasPermission(string $module, string $action): bool
    {
        if (!$this->role) {
            return false;
        }

        if ($this->role->slug === 'super-admin') {
            return true;
        }

        return $this->role->permissions()
            ->where('module', $module)
            ->where('action', $action)
            ->exists();
    }
}
