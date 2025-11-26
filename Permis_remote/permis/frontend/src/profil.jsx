import { useState, useEffect } from 'react';
import './profil.css';

function Profil() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    adresse: '',
    type_permis: ''
  });

  useEffect(() => {
    const fetchProfil = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:8000/api/candidat/profil', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json'
          }
        });

        if (!response.ok) {
              const errorData = await response.json();
      console.error('Status HTTP:', response.status);
      console.error('Erreur API:', errorData);
          throw new Error('Erreur lors du chargement des données');
        }

        const data = await response.json();

        setFormData({
          nom: data.utilisateur.nom,
          prenom: data.utilisateur.prenom,
          email: data.utilisateur.email,
          telephone: data.telephone,
          adresse: data.adresse,
          type_permis: data.type_permis
        });
      } catch (error) {
        console.error(error);
      }
    };

    fetchProfil();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEdit = () => setIsEditing(true);

  const handleSave = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8000/api/candidat/profil', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        console.log('Profil mis à jour:', data);
        setIsEditing(false);
      } else {
        console.error('Erreur API:', data.message || data.errors);
      }
    } catch (error) {
      console.error('Erreur lors de l\'envoi des données:', error);
    }
  };

  return (
    <div className='profil-container'>
      <h2>Informations personnelles</h2>
      {Object.entries(formData).map(([key, value]) => (
        <p key={key}>
          <strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong>{' '}
          {isEditing ? (
            <input
              type="text"
              name={key}
              value={value}
              onChange={handleChange}
            />
          ) : (
            value
          )}
        </p>
      ))}

      {isEditing ? (
        <button onClick={handleSave}>Enregistrer</button>
      ) : (
        <button onClick={handleEdit}>Modifier</button>
      )}
    </div>
  );
}

export default Profil;
