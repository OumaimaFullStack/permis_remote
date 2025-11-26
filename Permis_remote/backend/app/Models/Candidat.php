<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Candidat extends Model
{
    protected $table = 'candidat';  
    protected $primaryKey = 'id_candidat';
    public $timestamps = false;

    protected $fillable = [
        'id_utilisateur',
        'adresse',
        'telephone',
        'type_permis',
        'photo',
    ];
    public function utilisateur()
    {
        return $this->belongsTo(Utilisateur::class, 'id_utilisateur');
    }

    public function series()
    {
        return $this->belongsToMany(Serie::class, 'participe_serie', 'id_candidat', 'id_serie');
    }

    public function progressions()
    {
        return $this->hasMany(Progression::class, 'id_candidat');
    }

    public function exams()
    {
        return $this->hasMany(Exam::class, 'id_candidat');
    }

    public function notifications()
    {
        return $this->hasMany(Notification::class, 'id_candidat');
    }

    public function messages()
    {
        return $this->hasMany(Message::class, 'id_candidat');
    }
}
