<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class Product extends Model
{
    protected $connection = 'mongodb';
    protected $collection = 'products';

    protected $fillable = [
        'name',
        'description',
        'price',
        'image',
        'category',
        'stock',
        'rating',
        'badge',
    ];

    protected $casts = [
        'price' => 'float',
        'stock' => 'integer',
        'rating' => 'float',
    ];
}
