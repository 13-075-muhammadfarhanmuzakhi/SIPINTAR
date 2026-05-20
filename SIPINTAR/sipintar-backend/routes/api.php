<?php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\UserController;   // ← GANTI INI
use App\Http\Controllers\Api\ClassroomController;

// User Profile Routes
Route::get('/user/{nomorInduk}', [UserController::class, 'show']);
Route::post('/user/update/{nomorInduk}', [UserController::class, 'update']);

// Classroom Routes
Route::get('/classrooms', [ClassroomController::class, 'index']);
Route::post('/classroom/create', [ClassroomController::class, 'store']);