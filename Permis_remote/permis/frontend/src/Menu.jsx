import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faSignInAlt, 
  faCalendarCheck, 
  faListAlt, 
  faUser, 
  faEnvelope 
} from '@fortawesome/free-solid-svg-icons'; // Import des icônes

import './menu.css';

const Menu = () => {
  return (
    <div className="menu">
        
      <li>
        <Link to="/candidat/Series"><FontAwesomeIcon icon={faListAlt} style={{ marginRight: "12px" }} />Séries
        </Link>
      </li>
      <li>
        <Link to="/candidat/RV">         <FontAwesomeIcon icon={faCalendarCheck} style={{ marginRight: "12px" }} />
          Rendez vous d'exam</Link>
      </li>
      <li>
        <Link to="/candidat/prf"><FontAwesomeIcon icon={faUser} style={{ marginRight: "12px" }} /> 
         
         Consulter profil</Link>
      </li>
      <li>
        <Link to="/candidat/contact"><FontAwesomeIcon icon={faEnvelope} style={{ marginRight: "12px" }} />
          Contact</Link>
      </li>
    
    </div>
  );
};

export default Menu;
