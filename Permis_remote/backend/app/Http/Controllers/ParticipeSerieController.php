<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
class ParticipeSerieController extends Controller
{
     public function store($id_candidat, $id_serie)
    {
        // Vérifier si la ligne existe déjà (pour éviter les doublons)
        $exists = DB::table('participe_serie')
            ->where('id_candidat', $id_candidat)
            ->where('id_serie', $id_serie)
            ->exists();

        if (!$exists) {
            DB::table('participe_serie')->insert([
                'id_candidat' => $id_candidat,
                'id_serie' => $id_serie,
                'vu_le' => now(),
            ]);
        }

        return response()->json(['message' => 'Série marquée comme vue.']);
    }
    public function index($id_candidat)
{
    $seriesVues = DB::table('participe_serie')
        ->join('serie', 'participe_serie.id_serie', '=', 'serie.id_serie')
        ->where('participe_serie.id_candidat', $id_candidat)
        ->select('serie.id_serie', 'serie.titre', 'serie.fichier_url', 'participe_serie.vu_le')
        ->get();

    return response()->json($seriesVues);
}

}
