import React, { useState, useEffect } from "react";
import './Progression.css';

const Progression = () => {
  const [candidatsData, setCandidatsData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch('http://localhost:8000/api/progression')
      .then(res => res.json())
      .then(data => {
        // Adapter la réponse à ton design
        const adaptedData = data.map(candidat => ({
          id: candidat.id_candidat,
          nom:candidat.nom,
          prenom:candidat.prenom,
          series: candidat.series_vues,
          moyenne: candidat.pourcentage,
        }));
        setCandidatsData(adaptedData);
      })
      .catch(err => console.error("Erreur API progression:", err));
  }, []);

  // Filtrage
  const filteredCandidates = candidatsData.filter(candidat =>
    candidat.nom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination
  const indexOfLastCandidate = currentPage * itemsPerPage;
  const indexOfFirstCandidate = indexOfLastCandidate - itemsPerPage;
  const currentCandidates = filteredCandidates.slice(indexOfFirstCandidate, indexOfLastCandidate);
  const totalPages = Math.ceil(filteredCandidates.length / itemsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="progression-container">
      <h2>Progression des Candidats</h2>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Rechercher un candidat"
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>

      <div className="card-container">
        {currentCandidates.map((candidat) => (
          <div className="card" key={candidat.id}>
            <h3>{candidat.nom} {candidat.prenom}</h3>
            <p><strong>Séries vues:</strong> {candidat.series}</p>
            <p><strong>Moyenne:</strong> {candidat.moyenne}%</p>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button onClick={handlePreviousPage} disabled={currentPage === 1}>Précédent</button>
        <span>Page {currentPage} sur {totalPages}</span>
        <button onClick={handleNextPage} disabled={currentPage === totalPages}>Suivant</button>
      </div>
    </div>
  );
};

export default Progression;
