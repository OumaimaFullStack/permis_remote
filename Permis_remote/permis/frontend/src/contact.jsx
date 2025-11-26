import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import './contact.css';

const Contact = () => {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null); // pour afficher message de succès ou erreur

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token'); // token JWT stocké au login

    try {
      const response = await fetch('http://localhost:8000/api/messages/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ type: 'success', text: data.message });
        setMessage("");
      } else {
        setStatus({ type: 'error', text: data.message || 'Erreur serveur' });
      }
    } catch (error) {
      setStatus({ type: 'error', text: 'Erreur réseau' });
    }
  };

  return (
    <div className="contact-container">
      <h2>Formulaire de contact</h2>
      <form onSubmit={handleSubmit} className="contact-form">
        {/* Nom et Email ne sont plus nécessaires puisque récupérés via token */}
        
        <label>Message :</label>
        <textarea
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        /> <br />
        <button type="submit">Envoyer</button>
      </form>

      {status && (
        <p className={status.type === 'success' ? 'success' : 'error'}>
          {status.text}
        </p>
      )}

      <div className="footer">
        <p><FontAwesomeIcon icon={faEnvelope} /> Autoecole@gmail.com</p>
        <p><FontAwesomeIcon icon={faPhone} /> +212 6 XX XX XX XX</p>
      </div>
    </div>
  );
};

export default Contact;
