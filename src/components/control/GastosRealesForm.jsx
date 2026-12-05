import { useAppStore } from "../../store/useAppStore";
import InputNumero from "../ui/InputNumero";

export default function GastosRealesForm() {
  const rubros = useAppStore((s) => s.rubros);
  const real = useAppStore((s) => s.real);
  const setReal = useAppStore((s) => s.setReal);
  const setGastoReal = useAppStore((s) => s.setGastoReal);

  return (
    <section className="card card-border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body gap-4 p-4 sm:p-5">
        <h2 className="card-title text-base">Datos reales de la obra</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Días reales</legend>
            <InputNumero
              valor={real.dias}
              onChange={(v) => setReal("dias", v)}
              min="0"
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">
              Metros perforados reales
            </legend>
            <InputNumero
              valor={real.metros}
              onChange={(v) => setReal("metros", v)}
              min="0"
            />
          </fieldset>
        </div>

        <h3 className="mt-1 text-sm font-semibold">
          Gasto real por rubro (COP)
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rubros.map((rubro) => (
            <fieldset key={rubro.id} className="fieldset">
              <legend className="fieldset-legend">{rubro.nombre}</legend>
              <InputNumero
                valor={real.gastosPorRubro[rubro.id]}
                onChange={(v) => setGastoReal(rubro.id, v)}
                min="0"
              />
            </fieldset>
          ))}
        </div>
      </div>
    </section>
  );
}
