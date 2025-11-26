import { useState } from "react";
import './exam.css';

const Exam = ({ id_candidat, id_moniteur }) => {
  const user = JSON.parse(localStorage.getItem("user"));
const token = localStorage.getItem("token");
console.log("User:", user);
console.log("Token:", token);

  const [form, setForm] = useState({
    type: "",
    date: "",
    heure: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Préparer les données à envoyer
    const dataToSend = {
      type_exam: form.type,
      date_souhaite: form.date,
      heure_souhaite: form.heure,
    };

    try {
      const token = localStorage.getItem('token');
      const response = await fetch("http://localhost:8000/api/examens", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "Authorization": `Bearer ${token}`,
    
        },
        body: JSON.stringify(dataToSend)
      });

      if (!response.ok) {
        // Si erreur côté serveur, on récupère l’erreur
        const errorData = await response.json();
        throw new Error(errorData.message || "Erreur lors de la création");
      }

      const result = await response.json();
      setMessage("Rendez-vous demandé avec succès !");
      console.log("Réponse serveur:", result);
      
      // Optionnel : reset formulaire
      setForm({ type: "", date: "", heure: "" });

    } catch (error) {
      setMessage("Erreur : " + error.message);
      console.error("Erreur fetch:", error);
    }
  };

  return (
    <div className="exam-container">
      <p>Prenez votre rendez-vous facilement!</p>
      <form onSubmit={handleSubmit} className="formulaire">

        <div className="form-group">
          <label><strong>Type d'exam:</strong></label>
          <select name="type" value={form.type} onChange={handleChange} required>
            <option value="">-- Choisissez --</option>
            <option value="code">code</option>
            <option value="conduite">conduite</option>
          </select>
        </div>

        <div className="form-group">
          <label><strong>Date souhaitée:</strong></label>
          <input type="date" name="date" value={form.date} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label><strong>Heure souhaitée:</strong></label>
          <input type="time" name="heure" value={form.heure} onChange={handleChange} required />
        </div>

        <button type="submit">Envoyer</button>
      </form>

      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default Exam;
