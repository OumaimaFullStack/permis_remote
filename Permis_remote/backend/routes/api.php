<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Auth\ForgetPasswordController;
use App\Http\Controllers\CandidatController;
use App\Http\Controllers\Auth\PasswordResetController;
use App\Http\Controllers\StatistiqueController;
use App\Http\Controllers\ParticipeSerieController;
use App\Http\Controllers\SerieController;
use App\Http\Controllers\ProgressionController;
use App\Http\Controllers\ExamController;
use App\Http\Controllers\MessageController;
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:api')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
});
Route::post('/password/email', [ForgetPasswordController::class, 'sendResetLinkEmail']);
Route::post('/password/reset', [ PasswordResetController::class, 'reset']);

Route::apiResource('candidats', CandidatController::class);

Route::get('/statistiques', [StatistiqueController::class, 'index']);

// Marquer une série comme vue
Route::post('/progression/{id_candidat}/{id_serie}', [ParticipeSerieController::class, 'store']);
 
// Récupérer les séries vues par un candidat
Route::get('/progression/{id_candidat}', [ParticipeSerieController::class, 'index']);

//afficher toutes les séries
Route::get('/series', [SerieController::class, 'index']);
//afficher progression de chaque candidat

Route::get('/progression', [ProgressionController::class, 'index']);

Route::get('/examens', [ExamController::class, 'getExamensPourMoniteur']);
Route::middleware('auth:api')->group(function () {
    Route::post('/examens', [ExamController::class, 'store']);
    Route::put('/examens/update/{id}', [ExamController::class, 'update']);
});



Route::middleware('auth:api')->get('/candidat/profil', [CandidatController::class, 'profil']);
Route::middleware('auth:api')->put('/candidat/profil', [CandidatController::class, 'updateProfil']);

Route::middleware('auth:api')->post('/messages/send', [MessageController::class, 'sendMessage']);