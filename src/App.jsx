import { useState } from "react";
import { useAppStore } from "./store/useAppStore";
import ActividadForm from "./components/cotizador/ActividadForm";
import LineasTable from "./components/cotizador/LineasTable";
import ResumenCotizacion from "./components/cotizador/ResumenCotizacion";
import CatalogoEditor from "./components/parametros/CatalogoEditor";
import ParametrosEditor from "./components/parametros/ParametrosEditor";
import GastosRealesForm from "./components/control/GastosRealesForm";
import TablaControl from "./components/control/TablaControl";
import ResumenControl from "./components/control/ResumenControl";
import Rendimiento from "./components/control/Rendimiento";

const PESTANAS = [
  { id: "cotizacion", nombre: "Cotización" },
  { id: "control", nombre: "Control de obra" },
  { id: "parametros", nombre: "Catálogo y parámetros" },
];

export default function App() {
  const [pestana, setPestana] = useState("cotizacion");
  const reiniciar = useAppStore((s) => s.reiniciar);

  const handleReiniciar = () => {
    if (
      window.confirm(
        "¿Restablecer todos los datos a sus valores iniciales? Se perderán los cambios hechos.",
      )
    ) {
      reiniciar();
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-4 p-4">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Cotizador y control de obra</h1>
        <button className="btn btn-outline btn-sm" onClick={handleReiniciar}>
          Restablecer datos
        </button>
      </header>

      <div role="tablist" className="tabs tabs-border">
        {PESTANAS.map((p) => (
          <button
            key={p.id}
            role="tab"
            className={`tab ${pestana === p.id ? "tab-active" : ""}`}
            onClick={() => setPestana(p.id)}
          >
            {p.nombre}
          </button>
        ))}
      </div>

      <main>
        {pestana === "cotizacion" && (
          <div className="space-y-4">
            <ActividadForm />
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <LineasTable />
              </div>
              <ResumenCotizacion />
            </div>
          </div>
        )}
        {pestana === "control" && (
          <div className="space-y-4">
            <GastosRealesForm />
            <TablaControl />
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <ResumenControl />
              <Rendimiento />
            </div>
          </div>
        )}
        {pestana === "parametros" && (
          <div className="space-y-4">
            <CatalogoEditor />
            <ParametrosEditor />
          </div>
        )}
      </main>
    </div>
  );
}
