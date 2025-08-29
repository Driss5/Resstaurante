<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\MenuController;
use App\Http\Controllers\CommandeController;
use App\Http\Controllers\ContactController;

Route::get('/populaireAffich', [MenuController::class, 'PopulaireMenu']);
Route::post('/commande-info', [CommandeController::class, 'CommandeInfo']);
Route::post('/contact', [ContactController::class, 'store']);
Route::get('/menu', [MenuController::class, 'menu']);