<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Candidat;
use Illuminate\Http\Request;
use App\Models\Utilisateur;
use Illuminate\Support\Facades\Auth;
use Tymon\JWTAuth\Facades\JWTAuth;

class AuthController extends Controller
{
    // Enregistrement
public function register(Request $request)
{
    $request->validate([
        'nom' => 'required|string|max:255',
        'prenom' => 'required|string|max:255',
        'email' => 'required|string|email',
        'password' => 'required|string|min:8|confirmed',
    ]);

    // Chercher si un utilisateur avec cet email existe déjà
    $utilisateur = Utilisateur::where('email', $request->email)->first();

    if ($utilisateur) {
        if ($utilisateur->password !== null) {
            // L'utilisateur a déjà un mot de passe → doublon
            return response()->json(['error' => 'Cet email est déjà utilisé.'], 409);
        }

        // L'utilisateur existe mais sans mot de passe → compléter l’inscription
        $utilisateur->update([
            'nom' => $request->nom,
            'prenom' => $request->prenom,
            'password' => bcrypt($request->password),
        ]);

        // Optionnel : vérifier que le profil candidat existe (cas rare)
        $candidat = Candidat::firstOrCreate([
            'id_utilisateur' => $utilisateur->id,
        ]);

        return response()->json([
            'message' => 'Inscription complétée avec succès.',
            'utilisateur' => $utilisateur,
            'candidat' => $candidat,
        ], 200);
    }

    // Si aucun utilisateur n’existe → on le crée normalement
    $utilisateur = Utilisateur::create([
        'nom' => $request->nom,
        'prenom' => $request->prenom,
        'email' => $request->email,
        'password' => bcrypt($request->password),
        'role' => 'candidat',
    ]);

    $candidat = Candidat::create([
        'id_utilisateur' => $utilisateur->id,
    ]);

    return response()->json([
        'message' => 'Compte créé avec succès',
        'utilisateur' => $utilisateur,
        'candidat' => $candidat,
    ], 201);
}

    // Connexion


public function login(Request $request)
{
    $credentials = $request->only('email', 'password');

    if (!$token = JWTAuth::attempt($credentials)) {
        return response()->json(['error' => 'Email ou mot de passe invalide'], 401);
    }

    return response()->json([
        'token' => $token,
        'user' => auth()->user()
    ]);
}

    

    // Infos utilisateur connecté
    public function me()
    {
        return response()->json(auth('api')->user());
    }

    // Déconnexion
    public function logout()
    {
        auth('api')->logout();
        return response()->json(['message' => 'Déconnexion réussie']);
    }
}
