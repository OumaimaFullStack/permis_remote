import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './inscrp.css';

const Inscrp = () => {
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    password: "",
    role: "",
  });

  const navigate = useNavigate(); // Utilisation du hook useNavigate pour rediriger

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch('http://localhost:8000/api/register', {  // adapte l'URL à ton backend
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Si tu as besoin d’un token csrf ou autre, à ajouter ici
      },
      body: JSON.stringify(form),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Erreur API:', errorData);
      alert('Erreur lors de l\'inscription : ' + JSON.stringify(errorData.errors));
      return;
    }

    const data = await response.json();
    console.log('Inscription réussie:', data);

    // Redirection vers la page de connexion après succès
    navigate('/');
  } catch (error) {
    console.error('Erreur réseau ou serveur:', error);
    alert('Une erreur est survenue, veuillez réessayer.');
  }
};


  return (
    <div className='inscription-container'>
      <h1>Inscription</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="nom"
          placeholder="Entrer votre nom"
          value={form.nom}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="prenom"
          placeholder="Entrer votre prénom"
          value={form.prenom}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Entrer votre email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Entrer votre mot de passe"
          value={form.password}
          onChange={handleChange}
          required
        />
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          required
        >
          <option value="">Choisir un rôle</option>
          <option value="moniteur">Moniteur</option>
          <option value="candidat">Candidat</option>
        </select>
        <button type="submit">Valider</button>
      </form>
    </div>
  );
};

export default Inscrp;
