"use client";

import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function LineChartCategoria() {
  const [datos, setDatos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/api/productos-por-categoria")
      .then((res) => res.json())
      .then((data) => {
        setDatos(data);
        setCargando(false);
      });
  }, []);

  if (cargando) return <p>Cargando gráfico...</p>;

  const chartData = {
    labels: datos.map((d) => d.category),
    datasets: [
      {
        label: "Valor Promedio (USD)",
        data: datos.map((d) => d.promedio),
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        borderWidth: 2,
        pointBackgroundColor: "rgb(59, 130, 246)",
        pointRadius: 5,
        tension: 0.3,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: {
        display: true,
        text: "Valor Promedio de Productos por Categoría",
        font: { size: 16 },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { callback: (value) => `$${value.toLocaleString()}` },
      },
      x: {
        ticks: { maxRotation: 45, minRotation: 30 },
      },
    },
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <Line data={chartData} options={options} />
    </div>
  );
}