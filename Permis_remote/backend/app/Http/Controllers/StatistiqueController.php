<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Candidat;
use App\Models\Serie;
use App\Models\Exam;
use Illuminate\Support\Facades\DB;

class StatistiqueController extends Controller
{
    public function index()
    {
        return response()->json([
            'total_candidats' => Candidat::count(),

            'candidats_par_mois' => Candidat::selectRaw('MONTH(created_at) as mois, COUNT(*) as total')
                ->groupBy('mois')
                ->orderBy('mois')
                ->get(),

            'total_series' => Serie::count(),

            'examens_confirmes' => Exam::where('etat', 'confirme')->count(),
            'examens_en_attente' => Exam::where('etat', 'en attente')->count()
        ]);
    }
}
