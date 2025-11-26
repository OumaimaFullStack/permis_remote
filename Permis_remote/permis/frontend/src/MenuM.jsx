import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faUserGraduate,faChartBar,faChartLine,faCalendarCheck} from '@fortawesome/free-solid-svg-icons';
import './MenuM.css';

const MenuM = () => {
  return (
    <div className="MenuM">
      <ul>
        <li>
          <Link to="/moniteur/candidats">
            <FontAwesomeIcon icon={faUserGraduate} style={{ marginRight: "12px" }} /> Candidats
          </Link>
        </li>
        <li>
          <Link to="/moniteur/Dashboard">
            <FontAwesomeIcon icon={faChartBar}  style={{ marginRight: "12px" }}/> Tableau de Bord
          </Link>
        </li>
        <li>
          <Link to="/moniteur/Progression">
            <FontAwesomeIcon icon={faChartLine}  style={{ marginRight: "12px" }}/> Progression
          </Link>
        </li>
        <li>
          <Link to="/moniteur/planning">
            <FontAwesomeIcon icon={faCalendarCheck} style={{ marginRight: "12px" }} /> Planning examens
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default MenuM;
