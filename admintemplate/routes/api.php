<?php

use App\Http\Controllers\Api\AppointmentController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ContactMessageController;
use App\Http\Controllers\Api\CustomerController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\MasterController;
use App\Http\Controllers\Api\PublicBookingController;
use App\Http\Controllers\Api\ReviewController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\SettingController;
use App\Http\Controllers\Api\StoreScheduleController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public API Routes (Web & Mobile Booking)
|--------------------------------------------------------------------------
*/
Route::prefix('v1/public')->group(function () {
    Route::get('/services', [PublicBookingController::class, 'getServices']);
    Route::get('/masters', [PublicBookingController::class, 'getMasters']);
    Route::get('/availability', [PublicBookingController::class, 'checkAvailability']);
    Route::post('/appointments', [PublicBookingController::class, 'bookAppointment']);
    Route::get('/reviews', [PublicBookingController::class, 'getReviews']);
    Route::post('/reviews', [PublicBookingController::class, 'submitReview']);
    Route::post('/contact', [PublicBookingController::class, 'submitContact']);
    Route::get('/settings', [PublicBookingController::class, 'getSettings']);
    Route::get('/store-hours', [StoreScheduleController::class, 'getStoreHours']);
});

/*
|--------------------------------------------------------------------------
| Authentication Routes
|--------------------------------------------------------------------------
*/
Route::prefix('v1/auth')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('/reset-password', [AuthController::class, 'resetPassword']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::post('/change-password', [AuthController::class, 'changePassword']);
    });
});

/*
|--------------------------------------------------------------------------
| Protected Admin API Routes (Sanctum Auth Required)
|--------------------------------------------------------------------------
*/
Route::prefix('v1/admin')->middleware('auth:sanctum')->group(function () {
    // Dashboard & Analytics
    Route::get('/dashboard', [DashboardController::class, 'getStats']);

    // Staff Users Management
    Route::get('/users/roles', [UserController::class, 'roles']);
    Route::patch('/users/{id}/status', [UserController::class, 'toggleStatus']);
    Route::apiResource('/users', UserController::class);

    // Roles & Permissions Management
    Route::get('/permissions', [\App\Http\Controllers\Api\RolePermissionController::class, 'permissions']);
    Route::get('/roles', [\App\Http\Controllers\Api\RolePermissionController::class, 'roles']);
    Route::put('/roles/{id}/permissions', [\App\Http\Controllers\Api\RolePermissionController::class, 'syncRolePermissions']);

    // Customers Management
    Route::get('/customers/check-duplicate', [CustomerController::class, 'checkDuplicate']);
    Route::apiResource('/customers', CustomerController::class);

    // Services Management
    Route::apiResource('/services', ServiceController::class);

    // Store Schedule & Working Hours Management
    Route::get('/store-hours', [StoreScheduleController::class, 'getStoreHours']);
    Route::post('/store-hours', [StoreScheduleController::class, 'updateStoreHours']);
    Route::get('/master-hours/{masterId}', [StoreScheduleController::class, 'getMasterHours']);
    Route::post('/master-hours/{masterId}', [StoreScheduleController::class, 'updateMasterHours']);
    Route::get('/store-days', [StoreScheduleController::class, 'getStoreDays']);
    Route::post('/store-days', [StoreScheduleController::class, 'storeStoreDay']);
    Route::delete('/store-days/{id}', [StoreScheduleController::class, 'deleteStoreDay']);

    // Appointments Management
    Route::patch('/appointments/{id}/status', [AppointmentController::class, 'updateStatus']);
    Route::apiResource('/appointments', AppointmentController::class);

    // Reviews Management
    Route::patch('/reviews/{id}/status', [ReviewController::class, 'updateStatus']);
    Route::apiResource('/reviews', ReviewController::class)->only(['index', 'destroy']);

    // Contact Messages Management ("Contact Inquiries")
    Route::get('/contact-messages', [ContactMessageController::class, 'index']);
    Route::post('/contact-messages/{id}/reply', [ContactMessageController::class, 'reply']);
    Route::patch('/contact-messages/{id}/status', [ContactMessageController::class, 'updateStatus']);

    // Settings Management
    Route::get('/settings', [SettingController::class, 'index']);
    Route::post('/settings', [SettingController::class, 'update']);
});
