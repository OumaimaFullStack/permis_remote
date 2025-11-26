<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SerieController extends Controller
{
    public function index()
    {
        $series = DB::table('serie')->select('id_serie', 'titre', 'fichier_url')->get();
        return response()->json($series);
    }
}
