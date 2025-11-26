import React from "react";
import { useNavigate } from "react-router-dom";
import './header.css';
const Header=()=>{
    const navigate = useNavigate();
    const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/"); 
  };
    return(
        <div className="header">
            <div className="container">
            <img src="/auto-école.jpg" alt="Auto Ecole" />
            <h3>Auto Ecole</h3>  
            <button  className="deconnexion" onClick={handleLogout}>Déconnexion</button>
            </div>    
        </div>
    )
}
export default Header;