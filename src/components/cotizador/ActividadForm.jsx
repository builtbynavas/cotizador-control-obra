import { useAppStore } from "../../store/useAppStore";
import InputNumero from "../ui/InputNumero";

export default function ActividadForm() {
  const actividad = useAppStore((s) => s.actividad);
  const setActividad = useAppStore((s) => s.setActividad);
  const consumoCombustible = useAppStore((s) => s.consumoCombustible);
  const tiposProyecto = useAppStore((s) => s.tiposProyecto);

  return (
    <section className="card card-border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body gap-4 p-4 sm:p-5">
        <h2 className="card-title text-base">Actividad a cotizar</h2>
        <p className="text-sm text-base-content/65">{actividad.descripcion}</p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Metros lineales</legend>
            <InputNumero
              valor={actividad.metros}
              onChange={(v) => setActividad("metros", v)}
              min="0"
            />
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Días</legend>
            <InputNumero
              valor={actividad.dias}
              onChange={(v) => setActividad("dias", v)}
              min="0"
            />
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Diámetro de perforación</legend>
            <select
              className="select select-bordered select-sm w-full"
              value={actividad.diametroPulgadas}
              onChange={(e) =>
                setActividad("diametroPulgadas", Number(e.target.value))
              }
            >
              {consumoCombustible.map((c) => (
                <option key={c.diametroPulgadas} value={c.diametroPulgadas}>
                  {c.diametroPulgadas}"
                </option>
              ))}
            </select>
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Tipo de proyecto</legend>
            <select
              className="select select-bordered select-sm w-full"
              value={actividad.tipoProyectoId}
              onChange={(e) => setActividad("tipoProyectoId", e.target.value)}
            >
              {tiposProyecto.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.nombre}
                </option>
              ))}
            </select>
          </fieldset>
        </div>
      </div>
    </section>
  );
}
