import { Navigate,BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from "./header";
import Connexion from "./connexion";
import Inscrp from './inscrp';
import PasswordResetRequest from './passwordReset';
import ResetPassword from './resetPassword';
import CandidatLayout from './route/CandidatLayout';
import MoniteurLayout from './route/MoniteurLayout';
import Menu from './Menu'; 
import Exam from './exam';
import Profil from './profil';
import Contact from './contact';
import Candidats from './Candidats';
import Series from './Series';
import Dashboard from './Dashboard';
import Progression from './progression';
import PlanningExams from './Planning';

const App = () => {
  const user = JSON.parse(localStorage.getItem("user")) || { role: "candidat" };

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Connexion />} />
        <Route path="/inscrp" element={<Inscrp />} />
        <Route path="/password" element={<PasswordResetRequest />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />



        <Route path="/candidat" element={<CandidatLayout />}>
            <Route index element={<Navigate to="Series" />} />
            <Route path="menu" element={<Menu />} />
            <Route path="Series" element={<Series />} />
            <Route path="RV" element={<Exam />} />
         
            <Route path="prf" element={<Profil />} />
            <Route path="contact" element={<Contact />} />
          </Route>
        
        {user?.role === 'moniteur' && (
          <Route path="/moniteur" element={<MoniteurLayout />}>
            <Route index element={<Navigate to="candidats"/>}></Route>
            <Route path="candidats" element={<Candidats />} />
            <Route path="Dashboard" element={<Dashboard/>}></Route>
            <Route path="Progression" element={<Progression/>}></Route>
            <Route path="planning" element={<PlanningExams/>}></Route>

          </Route>
        )}
      </Routes>
    </BrowserRouter>
  );
};

export default App;
