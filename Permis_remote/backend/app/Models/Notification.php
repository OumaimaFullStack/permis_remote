<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Notification extends Model
{
     protected $table='notification';
    protected $primaryKey='id_notification';
     public $timestamps = false;
     protected $fillable=[
        'contenu',
        'date_envoie',
        'lu',
        'id_candidat'
     ];
      public function candidat()
    {
        return $this->belongsTo(Candidat::class, 'id_candidat');
    }
}
