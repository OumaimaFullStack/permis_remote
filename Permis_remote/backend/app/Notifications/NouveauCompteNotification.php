<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class NouveauCompteNotification extends Notification
{
    use Queueable;
    protected $passwordPlain;

    /**
     * Create a new notification instance.
     *
     * @return void
     */
      
    public function __construct($passwordPlain)
    {
           $this->passwordPlain = $passwordPlain;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @param  mixed  $notifiable
     * @return array
     */
    public function via($notifiable)
    {
        return ['mail'];
    }

    /**
     * Get the mail representation of the notification.
     *
     * @param  mixed  $notifiable
     * @return \Illuminate\Notifications\Messages\MailMessage
     */
    public function toMail($notifiable)
    {
       return (new MailMessage)
                    ->subject('Votre compte a été créé')
                    ->greeting('Bonjour ' . $notifiable->nom)
                    ->line('Votre compte candidat a été créé avec succès.')
                    ->line('Voici votre mot de passe temporaire : ' . $this->passwordPlain)
                    ->line('Nous vous recommandons de changer votre mot de passe après votre première connexion.')
                    ->action('Se connecter', 'http://localhost:5174') // mets ici l'URL de ta page de connexion
                    ->line('Merci de votre confiance !');
    }

    /**
     * Get the array representation of the notification.
     *
     * @param  mixed  $notifiable
     * @return array
     */
    public function toArray($notifiable)
    {
        return [
            //
        ];
    }
}
