<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    protected $fillable = [
        'name', 'country', 'avatar', 'text', 'rating',
    ];

    protected function casts(): array
    {
        return [
            'rating' => 'decimal:1',
        ];
    }
}
