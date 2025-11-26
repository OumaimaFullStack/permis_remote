<?php
namespace App\Models;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Support\Facades\Hash;
use Illuminate\Notifications\Notifiable; 
use Tymon\JWTAuth\Contracts\JWTSubject;
use App\Notifications\CustomResetPassword;


class Utilisateur extends Authenticatable implements JWTSubject 
{
    use Notifiable; 

    protected $table = 'utilisateur';
    protected $primaryKey = 'id_utilisateur';
    public $timestamps = false;

    protected $fillable = [
        'nom', 'prenom', 'email', 'password', 'role',
    ];

    protected $hidden = [
        'password',
    ];

    public function getJWTIdentifier()
    {
        return $this->getKey(); 
    }

    public function getJWTCustomClaims()
    {
        return []; 
    }
    public function sendPasswordResetNotification($token)
{
    $this->notify(new CustomResetPassword($token));
}
public function candidat()
{
    return $this->hasOne(Candidat::class, 'id_utilisateur');
}

}
