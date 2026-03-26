<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    // Listing all products
    public function index(Request $request): JsonResponse
    {
        $query = Product::query();
        $products = $query->latest()->get();

        return response()->json([
            'success' => true,
            'data' => $products,
            'total' => $products->count()
        ]);
    }

    // Listing by id
    public function show(string $id): JsonResponse
    {
        $product = Product::find($id);

        if (!$product) {
            return response()->json([
                'success' => false,
                'message' => 'Product not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $product
        ]);
    }

}
