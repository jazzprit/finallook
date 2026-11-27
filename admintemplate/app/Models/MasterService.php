<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MasterService extends Model
{
    use HasFactory;

    protected $fillable = [
        'master_id',
        'service_id',
        'status',
        'created_by',
        'updated_by',
    ];

    public function master()
    {
        return $this->belongsTo(User::class, 'master_id');
    }

    public function service()
    {
        return $this->belongsTo(Service::class, 'service_id');
    }
}
