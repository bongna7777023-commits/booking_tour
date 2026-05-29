<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Tour extends Model
{
    protected $fillable = [
        'name', 'image', 'type', 'destination', 'price',
        'duration', 'reviews_count', 'rating', 'tag', 'description',
    ];

    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
            'rating' => 'decimal:1',
        ];
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }
}
