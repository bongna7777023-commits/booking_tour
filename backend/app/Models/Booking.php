<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    protected $fillable = [
        'tour_id', 'start_date', 'end_date', 'adults', 'children',
        'total_amount', 'customer_name', 'customer_email', 'customer_phone',
    ];

    protected function casts(): array
    {
        return [
            'start_date' => 'date',
            'end_date' => 'date',
            'total_amount' => 'decimal:2',
        ];
    }

    public function tour()
    {
        return $this->belongsTo(Tour::class);
    }
}
