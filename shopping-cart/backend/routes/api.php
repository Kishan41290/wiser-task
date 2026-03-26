<?php

use App\Http\Controllers\Api\ProductController;
use Illuminate\Support\Facades\Route;

// Product routes
Route::prefix('products')->group(function () {
    Route::get('/',           [ProductController::class, 'index']);
    Route::get('/{id}',       [ProductController::class, 'show']);
});
