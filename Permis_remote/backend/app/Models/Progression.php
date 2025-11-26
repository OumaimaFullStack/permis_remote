<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Progression extends Model
{
    protected $table = 'progression'; // nom exact de la table dans ta BDD
    public $primarykey = 'id_progression ';  
    public $incrementing = true;  
    public $timestamps = false;           // pas de created_at / updated_at

    protected $fillable = [
        'score',
        'id_serie',
        'id_candidat',
        'id_moniteur'
    ];
    public function serie()
    {
        return $this->belongsTo(Serie::class, 'id_serie');
    }

    public function candidat()
    {
        return $this->belongsTo(Candidat::class, 'id_candidat');
    }

    public function moniteur()
    {
        return $this->belongsTo(Moniteur::class, 'id_moniteur');
    }
}
