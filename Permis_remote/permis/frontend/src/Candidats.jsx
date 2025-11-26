import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faEdit } from "@fortawesome/free-solid-svg-icons";
import './Candidats.css';

const Candidats = () => {
 const [formData, setFormData] = useState({
  nom: "",
  prenom: "",
  email: "",
  telephone: "",
  adresse: "",
  type_permis: ""
});


  const [liste, setListe] = useState([]);
  const [editionId, setEditionId] = useState(null);

  // Charger la liste des candidats depuis le backend au chargement
  useEffect(() => {
    fetch('http://localhost:8000/api/candidats')
      .then(res => res.json())
      .then(data => {
        console.log("Liste des candidats:",data)
        setListe(data);
      })
      .catch(console.error);
  }, []);

  // Gestion du formulaire
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Ajouter ou modifier un candidat via API
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editionId) {
      // Modifier candidat (PUT)
      fetch(`http://localhost:8000/api/candidats/${editionId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })
      .then(res => res.json())
      .then(updatedCandidat => {
        setListe(liste.map(c => (c.id_candidat === editionId ? updatedCandidat : c)));
        setEditionId(null);
        setFormData({
          nom: "",
          prenom: "",
          email: "",
          telephone: "",
          adresse: "",
          type_permis: ""
        });
      })
      .catch(console.error);
    } else {
      // Ajouter candidat (POST)
      fetch('http://localhost:8000/api/candidats', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })
      .then(res => res.json())
      .then(newCandidat => {
        setListe([...liste, newCandidat]);
        setFormData({
          nom: "",
          prenom: "",
          email: "",
          telephone: "",
          adresse: "",
          type_permis: ""
        });
      })
      .catch(console.error);
    }
  };

  // Supprimer un candidat via API
  const supprimer = (id_candidat) => {
    const confirmation = window.confirm("Êtes-vous sûr de vouloir supprimer ce candidat ?");
     if (!confirmation) return;
    fetch(`http://localhost:8000/api/candidats/${id_candidat}`, {
      method: 'DELETE'
    })
    .then(res => {
      if (res.ok) {
        setListe(liste.filter(c => c.id_candidat !== id_candidat));
      } else {
        alert('Erreur lors de la suppression');
      }
    })
    .catch(console.error);
  };

  // Remplir le formulaire pour modifier
 const modifier = (candidat) => {
  setFormData({
    nom: candidat.utilisateur?.nom || "",
    prenom: candidat.utilisateur?.prenom || "",
    email: candidat.utilisateur?.email || "",
    telephone: candidat.telephone || "",
    adresse: candidat.adresse || "",
    type_permis: candidat.type_permis || ""
  });
  setEditionId(candidat.id_candidat);
};


  return (
    <div className="Candidat-container">
      <h3>Gérez vos candidats</h3>
      <form onSubmit={handleSubmit}>
        <div className='input1'>
          <input type="text" name="nom" placeholder="Nom" value={formData.nom} onChange={handleChange} />
          <input type="text" name="prenom" placeholder="Prénom" value={formData.prenom} onChange={handleChange} />
        </div>
        <div className='input2'>
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
          <input type="text" name="telephone" placeholder="Téléphone" value={formData.telephone} onChange={handleChange} />
        </div>
        <div className='input3'>
          <input type="text" name="adresse" placeholder="Adresse" value={formData.adresse} onChange={handleChange} />
          <input type="text" name="type_permis" placeholder="Type de permis" value={formData.type_permis} onChange={handleChange} />
        </div>
        <button type="submit">{editionId ? "Modifier" : "Ajouter"}</button>
      </form>

      <h3>Liste des Candidats</h3>
      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Email</th>
            <th>Téléphone</th>
            <th>Adresse</th>
            <th>Type Permis</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {liste.map((candidat) => (
            <tr key={candidat.id_candidat}>
              <td>{candidat.id_candidat}</td>
             <td>{candidat.utilisateur?.nom || '-'}</td>
             <td>{candidat.utilisateur?.prenom || '-'}</td>
             <td>{candidat.utilisateur?.email || '-'}</td>
              <td>{candidat.telephone}</td>
              <td>{candidat.adresse}</td>
              <td>{candidat.type_permis}</td>
              <td>
                <button onClick={() => modifier(candidat)}>
                  <FontAwesomeIcon icon={faEdit} />
                </button>
                <button onClick={() => supprimer(candidat.id_candidat)}>
                  <FontAwesomeIcon icon={faTrash} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Candidats;
