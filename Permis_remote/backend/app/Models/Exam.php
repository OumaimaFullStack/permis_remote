<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Exam extends Model
{
    protected $table = 'exam';  
    protected $primaryKey = 'id_exam';
    public $timestamps = false;

    protected $fillable = [
        'type_exam',
        'date_souhaite',
        'heure_souhaite',
        'etat',
        'id_candidat',
        'id_moniteur'
    ];
     public function candidat()
    {
        return $this->belongsTo(Candidat::class, 'id_candidat');
    }

    public function moniteur()
    {
        return $this->belongsTo(Moniteur::class, 'id_moniteur');
    }
}
