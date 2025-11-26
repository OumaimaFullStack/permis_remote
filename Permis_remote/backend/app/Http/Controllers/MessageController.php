<?php

namespace App\Http\Controllers;
use App\Models\Message;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\DB;

class MessageController extends Controller
{
   // Envoi message + stockage en base
    public function sendMessage(Request $request)
    {
        if (!$request->isJson()) {
        return response()->json(['message' => 'Format invalide.'], 400);
    }

        $request->merge(json_decode($request->getContent(), true));

        $user = auth()->user(); // Candidat connecté

        $request->validate([
            'message' => 'required|string',
        ]);
        $candidat = $user->candidat;
if (!$candidat) {
    return response()->json(['error' => 'Aucun candidat trouvé pour cet utilisateur'], 404);
}
        // Création du message dans la base
        $message = Message::create([
            'message' => $request->message,
            'date_envoie' => now(),
            'id_candidat' => $candidat->id_candidat, // Ou id_candidat si tu préfères, adapter en fonction
        ]);

        // Envoi d'un email à l'auto-école
        $autoEcoleEmail = 'saksomed001@gmail.com'; // Remplace par l'email réel

        Mail::raw($request->message, function ($mail) use ($autoEcoleEmail, $user) {
            $mail->to($autoEcoleEmail)
                 ->subject('Nouveau message du candidat ' . $user->nom . ' ' . $user->prenom)
                 ->from($user->email);
        });

        return response()->json(['message' => 'Message envoyé avec succès.'], 200);
    }
}
