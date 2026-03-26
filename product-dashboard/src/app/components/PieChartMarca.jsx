"use client";

import { useEffect, useState } from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

export default function PieChartMarca() {
  const [datos, setDatos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/api/productos-por-marca")
      .then((res) => res.json())
      .then((data) => {
        setDatos(data);
        setCargando(false);
      });
  }, []);

  if (cargando) return <p>Cargando gráfico...</p>;

  const colores = [
    "rgba(239, 68, 68, 0.8)",
    "rgba(59, 130, 246, 0.8)",
    "rgba(234, 179, 8, 0.8)",
    "rgba(34, 197, 94, 0.8)",
    "rgba(168, 85, 247, 0.8)",
  ];

  const chartData = {
    labels: datos.map((d) => d.marca),
    datasets: [
      {
        label: "Cantidad de Productos",
        data: datos.map((d) => d.cantidad),
        backgroundColor: colores.slice(0, datos.length),
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "bottom" },
      title: {
        display: true,
        text: "Cantidad de Productos por Marca",
        font: { size: 16 },
      },
    },
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center">
      <div className="w-full max-w-sm">
        <Pie data={chartData} options={options} />
      </div>
    </div>
  );
}