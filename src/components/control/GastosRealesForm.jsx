import { useAppStore } from "../../store/useAppStore";
import InputNumero from "../ui/InputNumero";

export default function GastosRealesForm() {
  const rubros = useAppStore((s) => s.rubros);
  const real = useAppStore((s) => s.real);
  const setReal = useAppStore((s) => s.setReal);
  const setGastoReal = useAppStore((s) => s.setGastoReal);

  return (
    <section className="card card-border bg-base-100">
      <div className="card-body">
        <h2 className="card-title">Datos reales de la obra</h2>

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

        <h3 className="mt-2 font-semibold">Gasto real por rubro (COP)</h3>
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
