<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;


class ExamController extends Controller
{
    //  Candidat soumet une demande d'examen
    public function store(Request $request)
    {
         $user = Auth::user();  
         $candidat = $user->candidat;
         // Récupère l'utilisateur authentifié via JWT
      if (!$candidat) {
    return response()->json(['message' => 'Utilisateur non authentifié ou non candidat'], 401);
}
        $request->validate([
            'type_exam' => 'required|in:code,conduite',
            'date_souhaite' => 'required|date',
            'heure_souhaite' => 'required',
            'id_moniteur' => 'nullable|exists:moniteur,id_moniteur',
        ]);

        DB::table('exam')->insert([
            'type_exam' => $request->type_exam,
            'date_souhaite' => $request->date_souhaite,
            'heure_souhaite' => $request->heure_souhaite,
            'etat' => 'en attente',
            'id_candidat' => $candidat->id_candidat,  
            'id_moniteur' => $request->id_moniteur,
        ]);

        return response()->json(['message' => 'Rendez-vous enregistré avec succès !'], 201);
    }

    //  Moniteur consulte les examens attribués
    public function getExamensPourMoniteur($id_moniteur=null)
    {
       
    $examens = DB::table('exam')
        ->join('candidat', 'exam.id_candidat', '=', 'candidat.id_candidat')
        ->join('utilisateur as candidat_user', 'candidat.id_utilisateur', '=', 'candidat_user.id_utilisateur')
        ->select(
            'exam.id_exam',
            'candidat_user.nom as candidat_nom',
            'candidat_user.prenom as candidat_prenom',
            'exam.date_souhaite',
            'exam.heure_souhaite',
            'exam.etat'
        )
        ->orderBy('exam.date_souhaite', 'asc')
        ->get();
    return response()->json($examens);
    }

    //  Moniteur met à jour l’examen 
   public function update(Request $request, $id)
{
    // Validation
    $request->validate([
        'date_souhaite' => 'sometimes|date',
        'heure_souhaite' => 'sometimes',
        'etat' => 'sometimes|in:en attente,confirme,modifie',
        'id_moniteur' => 'required|integer|exists:moniteur,id_moniteur',
    ]);

    // Récupérer l'examen actuel
    $examen = DB::table('exam')->where('id_exam', $id)->first();
    if (!$examen) {
        return response()->json(['message' => 'Examen non trouvé'], 404);
    }

    // Vérifier si date ou heure est modifiée
    $dateModifiee = isset($request->date_souhaite) && $request->date_souhaite !== $examen->date_souhaite;
    $heureModifiee = isset($request->heure_souhaite) && $request->heure_souhaite !== $examen->heure_souhaite;

    // Si date ou heure modifiée, changer état en 'modifie'
    $etat = $request->etat ?? $examen->etat;
    if ($dateModifiee || $heureModifiee) {
        $etat = 'confirme';
    }

    // Mise à jour
    DB::table('exam')
        ->where('id_exam', $id)
        ->update([
            'date_souhaite' => $request->date_souhaite ?? $examen->date_souhaite,
            'heure_souhaite' => $request->heure_souhaite ?? $examen->heure_souhaite,
            'etat' => $etat,
            'id_moniteur'=> $request->id_moniteur,
        ]);

    // Créer la notification pour le candidat
    // Récupérer id du candidat associé à cet examen
    $candidat = DB::table('candidat')->where('id_candidat', $examen->id_candidat)->first();
    if ($candidat) {
        $contenu = "Votre examen a été modifié. Nouvelle date : " 
                   . ($request->date_souhaite ?? $examen->date_souhaite) 
                   . " à " 
                   . ($request->heure_souhaite ?? $examen->heure_souhaite);

        // Enregistrer la notification (exemple basique)
        DB::table('notification')->insert([
            'id_candidat' =>$candidat->id_candidat,
            'contenu' => $contenu,
            'date_envoi' => now(),
        ]);
    }

    return response()->json(['message' => 'Examen mis à jour avec succès.']);
}

}
