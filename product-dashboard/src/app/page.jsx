import LineChartCategoria from "./components/LineChartCategoria";
import PieChartMarca from "./components/PieChartMarca";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Dashboard de Productos
        </h1>
        <p className="text-center text-gray-500 mb-10">
          Análisis visual de la tabla de productos
        </p>
        <div className="mb-10">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Valor Promedio por Categoría
          </h2>
          <LineChartCategoria />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
             Cantidad de Productos por Marca
          </h2>
          <PieChartMarca />
        </div>
      </div>
    </main>
  );
}