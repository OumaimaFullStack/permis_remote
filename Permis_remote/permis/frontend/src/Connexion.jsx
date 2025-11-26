import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './connexion.css';

const Connexion = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === "email") setEmail(value);
        else if (name === "password") setPassword(value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch('http://localhost:8000/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                     'Authorization': `Bearer ${localStorage.getItem('token')}`,
                },
                body: JSON.stringify({ email, password }),
            });

            if (!response.ok) {
                let errorData = {};
                try {
                    errorData = await response.json();
                } catch {
                    alert('Erreur inconnue lors de la connexion.');
                    return;
                }

                console.error('Erreur API:', errorData);

                if (errorData.error) {
                    alert('Erreur lors de la connexion : ' + errorData.error);
                } else if (errorData.errors) {
                    const errors = Object.values(errorData.errors).flat().join(', ');
                    alert('Erreur lors de la connexion : ' + errors);
                } else {
                    alert('Erreur lors de la connexion : erreur inconnue');
                }

                return;
            }

            const data = await response.json();
            console.log('Connexion réussie:', data);
            localStorage.setItem("user", JSON.stringify(data.user));
            localStorage.setItem("token", data.token);
            const userRole = data.user?.role;

            if (userRole === 'candidat') {
                navigate('/candidat');
            } else if (userRole === 'moniteur') {
                navigate('/moniteur');
            } else {
                alert("Rôle utilisateur inconnu.");
            }
        } catch (error) {
            console.error('Erreur réseau ou serveur:', error);
            alert('Une erreur est survenue, veuillez réessayer.');
        }
    };

    return (
        <div className='conn-container'>
            <form onSubmit={handleSubmit} className='form'>
                <h2>Connexion</h2>
                <p>Connectez-vous pour accéder à la plateforme</p><br />
                <input
                    type="text"
                    name='email'
                    placeholder='Entrez votre email'
                    value={email}
                    onChange={handleChange}
                    required
                /><br />
                <input
                    type="password"
                    name="password"
                    placeholder='Entrez votre mot de passe'
                    value={password}
                    onChange={handleChange}
                    required
                /><br />
                <Link to='/password' className='pass'>Mot de passe oublié ?</Link><br />
                <button type="submit">Se connecter</button><br />
                <p>Vous n'avez pas de compte ? <Link to="/inscrp">S'inscrire</Link></p>
            </form>
        </div>
    );
};

export default Connexion;
