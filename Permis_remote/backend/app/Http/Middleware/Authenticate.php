<?php

namespace App\Http\Middleware;

use Illuminate\Auth\Middleware\Authenticate as Middleware;

class Authenticate extends Middleware
{
    /**
     * Get the path the user should be redirected to when they are not authenticated.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return string|null
     */
    protected function redirectTo($request)
{
    // Si c'est une requête API (ex: via Accept: application/json ou route api), ne redirige pas
    if ($request->expectsJson() || $request->is('api/*')) {
        return null; // Pas de redirection, renvoie 401 JSON
    }

    // Sinon, redirige vers la route 'login' (uniquement si elle existe)
    return route('login');
}
protected function unauthenticated($request, array $guards)
{
    if ($request->expectsJson() || $request->is('api/*')) {
        return response()->json(['error' => 'Non authentifié'], 401);
    }

    return redirect()->guest(route('login'));
}

}
