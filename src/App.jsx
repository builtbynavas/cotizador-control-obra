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
import logo from "./assets/logo-horizontal.svg";
import logoFooter from "./assets/footer.svg";

const PESTANAS = [
  {
    id: "cotizacion",
    nombre: "Cotizador",
    descripcion: "Calcula el valor de tu cotización con AIU e IVA.",
    icono: "calculator",
  },
  {
    id: "control",
    nombre: "Control de obra",
    descripcion: "Compara el presupuesto con los gastos reales del proyecto.",
    icono: "chart",
  },
  {
    id: "catalogo",
    nombre: "Catálogo de precios",
    descripcion: "Consulta y actualiza los precios de los elementos.",
    icono: "layers",
  },
  {
    id: "parametros",
    nombre: "Parámetros",
    descripcion: "Configura porcentajes y reglas de cálculo del sistema.",
    icono: "settings",
  },
];

const ICONOS = {
  calculator: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8 7h8M8 11h2m4 0h2m-8 4h2m4 0h2m-8 3h2m4 0h2" />
    </>
  ),
  chart: (
    <>
      <path d="M4 19V5m0 14h17" />
      <path d="m7 15 4-4 3 2 6-7" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </>
  ),
  settings: (
    <>
      <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
      <path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 0 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V2a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2 2.9Z" />
    </>
  ),
};

function Icono({ nombre }) {
  return (
    <svg
      aria-hidden="true"
      className="size-5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONOS[nombre]}
    </svg>
  );
}

function Navegacion({ pestana, onChange, compact = false }) {
  return (
    <nav
      className={compact ? "flex gap-2 overflow-x-auto pb-1" : "grid gap-1.5"}
      aria-label="Navegación principal"
    >
      {PESTANAS.map((p) => (
        <button
          key={p.id}
          type="button"
          className={`btn ${
            compact
              ? "btn-sm min-h-10 shrink-0"
              : "min-h-11 w-full justify-start"
          } ${
            pestana === p.id
              ? "btn-primary"
              : compact
                ? "btn-ghost border-0 shadow-none"
                : "btn-ghost border-0 shadow-none text-secondary-content hover:bg-white/10"
          }`}
          aria-current={pestana === p.id ? "page" : undefined}
          onClick={() => onChange(p.id)}
        >
          <Icono nombre={p.icono} />
          <span>{p.nombre}</span>
        </button>
      ))}
    </nav>
  );
}

export default function App() {
  const [pestana, setPestana] = useState("cotizacion");
  const reiniciar = useAppStore((s) => s.reiniciar);
  const pestanaActiva = PESTANAS.find((p) => p.id === pestana);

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
    <div className="min-h-screen bg-base-200 font-sans text-base-content">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col bg-secondary px-4 py-7 text-secondary-content shadow-xl lg:flex">
        <a
          className="mb-12 ml-2 flex flex-col gap-2 text-secondary-content no-underline"
          href="#inicio"
          onClick={(event) => {
            event.preventDefault();
            setPestana("cotizacion");
          }}
          aria-label="IG+ Ingeniería, ir al cotizador"
        >
          <img
            className="w-full max-w-48 rounded brightness-0 invert p-2"
            src={logo}
            alt="IG+ Ingeniería que construye soluciones"
          />
        </a>

        <div className="mb-3 ml-2 text-[9px] font-bold tracking-[0.13em] text-secondary-content/60">
          GESTIÓN DE PROYECTOS
        </div>
        <Navegacion pestana={pestana} onChange={setPestana} />

        <div className="mt-auto border-t flex items-center flex-col border-secondary-content/15 px-2 pt-5">
          <img
            className="mb-2 size-12 brightness-0 invert"
            src={logoFooter}
            alt="IG+"
          />
          <p className="mt-1 max-w-44 text-[11px] leading-relaxed text-secondary-content/80">
            Construyendo un futuro sostenible
          </p>
        </div>
      </aside>

      <header className="sticky top-0 z-20 border-b border-base-300 bg-base-100 px-4 py-3 lg:hidden">
        <a
          className="flex items-center text-secondary no-underline"
          href="#inicio"
          onClick={(event) => {
            event.preventDefault();
            setPestana("cotizacion");
          }}
          aria-label="IG+ Ingeniería, ir al cotizador"
        >
          <img
            className="h-auto w-36"
            src={logo}
            alt="IG+ Ingeniería que construye soluciones"
          />
        </a>
        <div className="mt-3">
          <Navegacion pestana={pestana} onChange={setPestana} compact />
        </div>
      </header>

      <div className="lg:ml-64">
        <header className="sticky top-0 z-10 hidden min-h-16 items-center justify-between gap-4 border-b border-base-300 bg-base-100/95 px-6 backdrop-blur lg:flex xl:px-9">
          <div className="flex items-center gap-3 text-xs font-medium text-base-content/70">
            <img className="size-7" src={logoFooter} alt="IG+" />
            <span aria-hidden="true">/</span>
            <span>{pestanaActiva.nombre}</span>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm border-base-300 bg-base-100 text-xs font-semibold normal-case text-base-content/80"
            onClick={handleReiniciar}
          >
            Restablecer datos
          </button>
        </header>

        <main className="mx-auto w-full max-w-[1540px] px-4 py-6 sm:px-6 lg:px-9 lg:py-9">
          <div className="mb-6">
            
            <h1 className="text-2xl font-bold tracking-tight text-base-content sm:text-3xl">
              {pestanaActiva.nombre}
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-base-content/65 sm:text-sm">
              {pestanaActiva.descripcion}
            </p>
          </div>

          <button
            type="button"
            className="btn btn-outline btn-sm mb-4 border-base-300 bg-base-100 text-xs font-semibold normal-case text-base-content/80 lg:hidden"
            onClick={handleReiniciar}
          >
            Restablecer datos
          </button>

          {pestana === "cotizacion" && (
            <div className="grid gap-4">
              <ActividadForm />
              <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.9fr)_minmax(270px,0.85fr)]">
                <LineasTable />
                <ResumenCotizacion />
              </div>
            </div>
          )}
          {pestana === "control" && (
            <div className="grid gap-4">
              <GastosRealesForm />
              <TablaControl />
              <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)]">
                <ResumenControl />
                <Rendimiento />
              </div>
            </div>
          )}
          {pestana === "catalogo" && <CatalogoEditor />}
          {pestana === "parametros" && <ParametrosEditor />}
        </main>
      </div>
    </div>
  );
}
