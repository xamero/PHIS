<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [App\Http\Controllers\DashboardController::class, 'index'])->name('dashboard');

    Route::resource('members', App\Http\Controllers\MemberController::class);
    Route::resource('households', App\Http\Controllers\HouseholdController::class);
    Route::resource('housing-units', App\Http\Controllers\HousingUnitController::class);
    Route::post('housing-units/{housing_unit}/assign-households', [App\Http\Controllers\HousingUnitController::class, 'assignHouseholds'])->name('housing-units.assign-households');
});

require __DIR__.'/settings.php';
