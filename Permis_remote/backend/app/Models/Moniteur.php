<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Moniteur extends Model
{
    protected $table='moniteur';
    protected $primaryKey='id_moniteur';
     public $timestamps = false;
     protected $fillable=[
        'telephone',
     ];
}
