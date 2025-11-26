<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ProgressionController extends Controller
{
    public function index()
    {
        // Total des séries
        $totalSeries = DB::table('serie')->count();

        // Récupération des candidats avec le nombre de séries vues
        $progressions = DB::table('candidat')
            ->join('utilisateur', 'candidat.id_utilisateur', '=', 'utilisateur.id_utilisateur')
            ->leftJoin('participe_serie', 'candidat.id_candidat', '=', 'participe_serie.id_candidat')
             ->select(
            'candidat.id_candidat',
            'utilisateur.nom','utilisateur.prenom',
            DB::raw('COUNT(DISTINCT participe_serie.id_serie) as series_vues'),
            DB::raw("ROUND((COUNT(DISTINCT participe_serie.id_serie) / $totalSeries) * 100, 2) as pourcentage"))
            ->groupBy('candidat.id_candidat', 'utilisateur.nom','utilisateur.prenom')
            ->get();
        return response()->json($progressions);
    }
}
