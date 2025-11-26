import { Navigate } from "react-router-dom";
import { Outlet } from "react-router-dom";
import MenuM from '../MenuM';

const MoniteurLayout = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user?.role !== "moniteur") {
    return <Navigate to="/" />; // Redirige vers la page de connexion ou une autre page si le rôle ne correspond pas
  }

  return (
    <div>
      <MenuM />
      <div className="content">
        <Outlet />
      </div>
    </div>
  );
};

export default MoniteurLayout;
