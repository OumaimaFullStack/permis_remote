import React, { useEffect, useState } from 'react';
import './Series.css';

const Series = ({ id_candidat }) => {
  const [series, setSeries] = useState([]);

  // Récupérer les séries depuis le backend
  useEffect(() => {
    fetch('http://localhost:8000/api/series')
      .then(res => res.json())
      .then(data => setSeries(data))
      .catch(err => console.error('Erreur de chargement des séries:', err));
  }, []);

  // Fonction appelée quand un candidat clique sur une série (aperçu)
  const handleApercu = (id_serie) => {
    fetch(`http://localhost:8000/api/participe-serie/${id_candidat}/${id_serie}`, {
      method: 'POST',
    })
      .then(res => res.json())
      .then(data => {
        console.log('Marqué comme vu :', data);
      })
      .catch(err => {
        console.error('Erreur lors de l\'enregistrement de la vue :', err);
      });
  };

  return (
    <div className="series-container">
      <h1 className="series-main-title">Séries PDF</h1>
      <ul className="series-list">
        {series.map((serie, index) => (
          <li key={index} className="series-item">
            <span className="series-title">{serie.titre}</span>
            <div className="series-actions">
              <a
                href={`http://localhost:5173${serie.fichier_url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="series-btn preview"
                onClick={() => handleApercu(serie.id_serie)}
              >
                🔍 Aperçu
              </a>
              <a
                href={`http://localhost:5173${serie.fichier_url}`}
                download
                className="series-btn download"
              >
                ⬇️ Télécharger
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Series;
