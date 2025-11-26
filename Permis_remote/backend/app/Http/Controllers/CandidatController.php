<?php

namespace App\Http\Controllers;

use App\Models\Candidat;
use Illuminate\Support\Str;
use App\Models\Utilisateur;
use Illuminate\Support\Facades\Hash;
use Illuminate\Http\Request;

class CandidatController extends Controller
{
    public function index()
    {
        $candidats = Candidat::with('utilisateur')->get();
        return response()->json($candidats);
    }

    public function store(Request $request)
    {
        $passwordPlain = Str::random(8);
        $utilisateur = Utilisateur::create([
        'nom' => $request->nom,
        'prenom' => $request->prenom,
        'email' => $request->email,
        'password' => Hash::make($passwordPlain), // Ajoute un champ password dans le formulaire
        'role' => 'candidat', // ou un enum si tu veux gérer les rôles
    ]);

    // 2. Créer le candidat lié à cet utilisateur
    $candidat = Candidat::create([
        'id_utilisateur' => $utilisateur->id_utilisateur,
        'telephone' => $request->telephone,
        'adresse' => $request->adresse,
        'type_permis' => $request->type_permis,
    ]);
$utilisateur->notify(new \App\Notifications\NouveauCompteNotification($passwordPlain));
    // 3. Charger la relation pour la réponse
    $candidat->load('utilisateur');

    return response()->json($candidat, 201);

    }

    public function show($id)
    {
        $candidat = Candidat::with('utilisateur')->find($id);
        if (!$candidat) {
            return response()->json(['message' => 'Candidat non trouvé'], 404);
        }
        return response()->json($candidat);
    }

    public function update(Request $request, $id)
    {
        $candidat = Candidat::with('utilisateur')->find($id);
        if (!$candidat) {
            return response()->json(['message' => 'Candidat non trouvé'], 404);
        }

        $request->validate([
            "nom" => 'required|max:255',
            "prenom" => 'required|max:255',
            "email" => 'required|string|email|min:8|unique:utilisateur,email,' . $candidat->utilisateur->id_utilisateur  . ',id_utilisateur',
            "telephone" => 'required',
            "adresse" => 'required|string',
            "type_permis" => 'required|in:PermisA,PermisB,PermisC',
        ]);

        // Mettre à jour les infos utilisateur liées
        $candidat->utilisateur->update([
            "nom" => $request->nom,
            "prenom" => $request->prenom,
            "email" => $request->email
        ]);

        // Mettre à jour les infos du candidat
        $candidat->update([
            "telephone" => $request->telephone,
            "adresse" => $request->adresse,
            "type_permis" => $request->type_permis
        ]);

        return response()->json($candidat->load('utilisateur'), 200);
    }

    public function destroy($id)
    {
        $candidat = Candidat::find($id);
        if (!$candidat) {
            return response()->json(['message' => 'Candidat non trouvé'], 404);
        }

        // Supprimer également l'utilisateur lié si besoin
         
        $candidat->utilisateur()->delete(); 
        $candidat->delete();// si cascade ON DELETE n'est pas actif
       

        return response()->json(['message' => "Le candidat avec l'ID $id a été supprimé"], 200);
    }
    // Ce contrôleur sert à compléter les infos du candidat
public function updateProfil(Request $request)
{
    $user = auth()->user(); // Utilisateur connecté via JWT

    $request->validate([
        'nom' => 'required|string|max:255',
        'prenom' => 'required|string|max:255',
        'email' => 'required|string|email|max:255|unique:utilisateur,email,' . $user->id_utilisateur . ',id_utilisateur',
        'telephone' => 'required|string',
        'adresse' => 'required|string',
        'type_permis' => 'required|in:PermisA,PermisB,PermisC',
    ]);
    $user = Utilisateur::find(auth()->id());

    // 1. Mettre à jour la table utilisateur
   $user->nom = $request->nom;
$user->prenom = $request->prenom;
$user->email = $request->email;
$user->save();


    // 2. Mettre à jour la table candidat
    $candidat = Candidat::where('id_utilisateur', $user->id_utilisateur)->first();

    if (!$candidat) {
        return response()->json(['message' => 'Candidat non trouvé'], 404);
    }

    $candidat->update([
        'telephone' => $request->telephone,
        'adresse' => $request->adresse,
        'type_permis' => $request->type_permis,
    ]);

    // 3. Retourner les données à jour
    $candidat->load('utilisateur');

    return response()->json([
        'message' => 'Profil mis à jour',
        'candidat' => $candidat,
    ], 200);
}
public function profil()
{
    $user = auth()->user();

    $candidat = Candidat::with('utilisateur')
        ->where('id_utilisateur', $user->id_utilisateur)
        ->first();

    if (!$candidat) {
        return response()->json(['message' => 'Candidat non trouvé'], 404);
    }

    return response()->json($candidat->load('utilisateur'));
}


}