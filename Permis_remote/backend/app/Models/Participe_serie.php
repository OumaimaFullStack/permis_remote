<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\Pivot;

class ParticipeSerie extends Pivot
{
    protected $table = 'participe_serie'; // nom exact de la table dans ta BDD
    public $incrementing = false;         // pas de clé primaire auto-incrémentée (clé composite)
    public $timestamps = false;           // pas de created_at / updated_at

    protected $fillable = [
        'id_serie',
        'id_candidat',
    ];
}
