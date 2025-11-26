import { Outlet, Navigate } from "react-router-dom";
import Menu from "../Menu";

const CandidatLayout = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user?.role !== "candidat") {
    return <Navigate to="/" />;
  }

  return (
    <div >
        <Menu />
      <main >
        <Outlet />
      </main>
    </div>
  );
};

export default CandidatLayout;
