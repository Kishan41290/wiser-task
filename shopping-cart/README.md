# Shopping Cart System (Laravel + React + MongoDB Atlas)

## 🚀 Getting Started

### 1. Backend (Laravel)
- **Navigate to folder**: `cd shopping-cart/backend`
- **Install Dependencies**: `composer install`
- **Setup Environment**: Copy `.env.example` to `.env` and configure your `DB_URL` (MongoDB Atlas connection string).
- **Seed Data**: Run `php artisan db:seed` to populate the products.
- **Start Server**: `php artisan serve --port=8001`

### 2. Frontend (React + Vite)
- **Navigate to folder**: `cd shopping-cart/frontend`
- **Install Dependencies**: `npm install`
- **Start Development**: `npm run dev`
- **Access App**: Open `http://localhost:5173`

## 🛠️ Tech Stack
- **Frontend**: React.js, Vite, Axios, Context API
- **Backend**: Laravel 13, MongoDB Atlas
- **Database**: MongoDB (via `mongodb/laravel-mongodb`)