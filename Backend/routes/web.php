<?php

use App\Http\Controllers\ChatController;
use Illuminate\Support\Facades\Route;

Route::get('/',[ChatController::class,'index']);
Route::post('/generate',[ChatController::class,'generate'])->name('generate');
