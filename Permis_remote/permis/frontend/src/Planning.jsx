import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faEdit } from "@fortawesome/free-solid-svg-icons";
import './planning.css';

const PlanningExams = () => {
  const [dateExam, setDateExam] = useState("");
  const [examens, setExamens] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [newDate, setNewDate] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const id_moniteur = user?.id_moniteur;


  useEffect(() => {
    const fetchExamens = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/examens", {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json'
          }
        });

        if (!res.ok) throw new Error("Échec de chargement des examens");

        const data = await res.json();

        const mapped = data.map((exam) => ({
          id: exam.id_exam,
          candidat: `${exam.candidat_prenom ?? ""} ${exam.candidat_nom ?? ""}`.trim() || "Non précisé",
          date: exam.date_souhaite,
          heure: exam.heure_souhaite ?? "Non spécifiée",
          statut: exam.etat
        }));

        setExamens(mapped);
      } catch (err) {
        console.error("Erreur lors de la récupération des examens:", err);
      }
    };

    fetchExamens();
  }, [token]);

  const handleSaveDate = async (index) => {
    const examen = examens[index];
    try {
      const res = await fetch(`http://localhost:8000/api/examens/update/${examen.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          date_souhaite: newDate,
          etat: examen.statut,
          id_moniteur
        })
      });

      if (!res.ok) throw new Error("Erreur lors de la mise à jour");

      const updated = [...examens];
      updated[index].date = newDate;
      setExamens(updated);
      setEditIndex(null);
    } catch (err) {
      console.error("Erreur mise à jour date:", err);
    }
  };

  const handleValider = async (index) => {
    const examen = examens[index];
    try {
      const res = await fetch(`http://localhost:8000/api/examens/update/${examen.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          etat: "confirme",
          id_moniteur
        })
      });

      if (!res.ok) throw new Error("Erreur lors de la validation");

      const updated = [...examens];
      updated[index].statut = "confirme";
      setExamens(updated);
    } catch (err) {
      console.error("Erreur confirmation:", err);
    }
  };

  const handleModifierClick = (index) => {
    setEditIndex(index);
    setNewDate(examens[index].date);
  };

  const filteredExams = examens.filter((exam) =>
    dateExam === "" ? true : exam.date === dateExam
  );

  return (
    <div className="planning-container">
      <h3>Planning des examens</h3>

      <div className="filter-section">
        <label><strong>Date de l'examen:</strong></label>
        <input
          type="date"
          value={dateExam}
          onChange={(e) => setDateExam(e.target.value)}
        />
      </div>

      <table>
        <thead>
          <tr>
            <th>Candidat</th>
            <th>Date souhaitée</th>
            <th>Heure souhaitée</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredExams.length > 0 ? (
            filteredExams.map((exam, i) => (
              <tr key={exam.id}>
                <td>{exam.candidat}</td>
                <td>
                  {editIndex === i ? (
                    <>
                      <input
                        type="date"
                        value={newDate}
                        onChange={(e) => setNewDate(e.target.value)}
                      />
                      <button onClick={() => handleSaveDate(i)}>
                        Sauvegarder
                      </button>
                    </>
                  ) : (
                    exam.date
                  )}
                </td>
                <td>{exam.heure}</td>
                <td>{exam.statut}</td>
                <td>
                  {editIndex !== i && (
                    <button onClick={() => handleModifierClick(i)}>
                      <FontAwesomeIcon icon={faEdit} style={{ marginRight: "10px" }} />
                      Modifier
                    </button>
                  )}
                  {exam.statut !== "confirme" && (
                    <button onClick={() => handleValider(i)}>
                      <FontAwesomeIcon icon={faCheck} style={{ marginRight: "10px" }} />
                      Valider
                    </button>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">Aucun examen trouvé pour cette date</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PlanningExams;
