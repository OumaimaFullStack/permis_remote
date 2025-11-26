<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Message  extends Model
{
     protected $table='messages';
    protected $primaryKey='id_message';
     public $timestamps = false;
     protected $fillable=[
        'message',
        'date_envoie',
        'id_candidat'
     ];
     public function candidat()
    {
        return $this->belongsTo(Candidat::class, 'id_candidat');
    }
}
