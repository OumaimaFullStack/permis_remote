<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Serie extends Model
{
     protected $table = 'serie'; // nom exact de la table dans ta BDD
protected $primaryKey = 'id_serie';  
    public $timestamps = false;           // pas de created_at / updated_at

    protected $fillable = [
        'titre',
        'fichier_url'
    ];
    public function progressions()
    {
        return $this->hasMany(Progression::class, 'id_serie');
    }
    public function candidats()
{
    return $this->belongsToMany(Candidat::class, 'participe_serie', 'id_serie', 'id_candidat');
}

}
