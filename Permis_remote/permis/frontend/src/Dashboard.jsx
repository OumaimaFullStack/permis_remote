import React, { useEffect, useState } from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import "./Dashboard.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const [stats, setStats] = useState({
    total_candidats: 0,
    total_series: 0,
    examens_confirmes: 0,
    examens_en_attente: 0,
    candidats_par_mois: [],
  });

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/statistiques")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Erreur lors du chargement des statistiques");
        }
        return response.json();
      })
      .then((data) => {
        setStats({
          total_candidats: data.total_candidats,
          total_series: data.total_series,
          examens_confirmes: data.examens_confirmes,
          examens_en_attente: data.examens_en_attente,
          candidats_par_mois: data.candidats_par_mois,
        });
      })
      .catch((error) => {
        console.error("Erreur:", error);
      });
  }, []);

  const barData = {
    labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"],
    datasets: [
      {
        label: "Candidats inscrits",
        data: Array(12).fill(0).map((_, index) => {
          const moisTrouve = stats.candidats_par_mois.find((item) => item.mois === index + 1);
          return moisTrouve ? moisTrouve.total : 0;
        }),
        backgroundColor: "#6b7280",
      },
    ],
  };

  const pieData = {
    labels: ["Examens confirmés", "Examens en attente"],
    datasets: [
      {
        data: [stats.examens_confirmes, stats.examens_en_attente],
        backgroundColor: ["rgb(161, 40, 40)", "#dc2626"],
      },
    ],
  };

  return (
    <div className="dashboard-container">
      <h2>Tableau de Bord</h2>

      <div className="stats-cards">
        <div className="stat-card">
          <h4>Total Candidats</h4>
          <p>{stats.total_candidats}</p>
        </div>
        <div className="stat-card">
          <h4>Total Séries</h4>
          <p>{stats.total_series}</p>
        </div>
      </div>

      <div className="charts-container">
        <div className="chart">
          <h3>Candidats inscrits par mois</h3>
          <Bar data={barData} />
        </div>

        <div className="chart">
          <h3>Examens confirmés vs en attente</h3>
          <Pie data={pieData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
