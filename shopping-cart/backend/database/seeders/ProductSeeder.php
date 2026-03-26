<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Clear existing products
        Product::truncate();

        $products = [
            [
                'name' => 'AirPods Pro',
                'description' => 'Active Noise Cancellation, Transparency mode, Personalised Spatial Audio with dynamic head tracking.',
                'price' => 249.99,
                'image' => 'https://images.unsplash.com/photo-1588423771073-b8903fead714?w=600&auto=format&fit=crop&q=80',
                'category' => 'Electronics',
                'stock' => 50,
                'rating' => 4.8,
                'badge' => 'Best Seller'
            ],
            [
                'name' => 'Sony WH-1000XM5 Headphones',
                'description' => 'Industry-leading noise canceling with 8 microphones. Up to 30 hours battery life.',
                'price' => 349.99,
                'image' => 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&auto=format&fit=crop&q=80',
                'category' => 'Electronics',
                'stock' => 30,
                'rating' => 4.9,
                'badge' => 'Top Rated'
            ],
            [
                'name' => 'MacBook Air M3',
                'description' => 'Supercharged by the next-generation M3 chip. Up to 18 hours battery, fanless design.',
                'price' => 1099.00,
                'image' => 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80',
                'category' => 'Electronics',
                'stock' => 20,
                'rating' => 4.9,
                'badge' => 'New'
            ],
            [
                'name' => 'Nike Air Force 1',
                'description' => 'Classic Basketball sneaker with a durable leather upper. Timeless style for every wardrobe.',
                'price' => 110.00,
                'image' => 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
                'category' => 'Fashion',
                'stock' => 100,
                'rating' => 4.7,
                'badge' => 'Popular'
            ],
            [
                'name' => 'Levi\'s 501 Original Jeans',
                'description' => 'The original straight fit jean since 1873. Made with 100% cotton denim.',
                'price' => 79.50,
                'image' => 'https://images.unsplash.com/photo-1560243563-062bfc001d68?w=600&auto=format&fit=crop&q=80',
                'category' => 'Fashion',
                'stock' => 80,
                'rating' => 4.5,
                'badge' => null
            ],
            [
                'name' => 'Samsung 4K Smart TV 55"',
                'description' => 'Crystal UHD 4K display with AI upscaling and Tizen OS for seamless streaming.',
                'price' => 699.99,
                'image' => 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600&auto=format&fit=crop&q=80',
                'category' => 'Electronics',
                'stock' => 15,
                'rating' => 4.6,
                'badge' => 'Sale'
            ],
            [
                'name' => 'Dyson V15 Detect Vacuum',
                'description' => 'Laser dust detection reveals hidden dust. Up to 60 min run time with HEPA filtration.',
                'price' => 599.99,
                'image' => 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop&q=80',
                'category' => 'Home & Kitchen',
                'stock' => 25,
                'rating' => 4.7,
                'badge' => 'Top Rated'
            ],
            [
                'name' => 'Instant Pot Duo 7-in-1',
                'description' => 'Pressure cooker, slow cooker, rice cooker, steamer, sauté pan, yogurt maker & warmer.',
                'price' => 89.95,
                'image' => 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&auto=format&fit=crop&q=80',
                'category' => 'Home & Kitchen',
                'stock' => 60,
                'rating' => 4.8,
                'badge' => 'Best Seller'
            ],
            [
                'name' => 'Adidas Ultraboost 24',
                'description' => 'Responsive BOOST midsole with a Primeknit upper. Exceptional energy return for runners.',
                'price' => 189.99,
                'image' => 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
                'category' => 'Sports',
                'stock' => 70,
                'rating' => 4.7,
                'badge' => 'New'
            ],
            [
                'name' => 'Kindle Paperwhite',
                'description' => 'Now with a 6.8" display, adjustable warm light. Waterproof design, 10 weeks battery life.',
                'price' => 139.99,
                'image' => 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80',
                'category' => 'Electronics',
                'stock' => 45,
                'rating' => 4.6,
                'badge' => null
            ],
            [
                'name' => 'Yoga Mat Premium',
                'description' => 'Non-slip texture with eco-friendly TPE material. 6mm thick cushioning for joint support.',
                'price' => 45.00,
                'image' => 'https://images.unsplash.com/photo-1601925228008-50ba888b06d0?w=600&auto=format&fit=crop&q=80',
                'category' => 'Sports',
                'stock' => 120,
                'rating' => 4.5,
                'badge' => null
            ],
            [
                'name' => 'LEGO Technic Set',
                'description' => 'Build a realistic model with moving parts. Over 1200 pieces for ages 10 and up.',
                'price' => 129.99,
                'image' => 'https://images.unsplash.com/photo-1559539179-bb5bb96283c6?w=600&auto=format&fit=crop&q=80',
                'category' => 'Toys',
                'stock' => 35,
                'rating' => 4.9,
                'badge' => 'Popular'
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }

        echo "\u{2705}  Seeded " . count($products) . " products successfully!\n";
    }
}
