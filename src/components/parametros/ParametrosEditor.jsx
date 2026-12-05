import { useAppStore } from "../../store/useAppStore";
import InputNumero from "../ui/InputNumero";

// Textos de interfaz para cada clave de "parametros" del JSON
const PARAMETROS_AIU = [
  { clave: "administracionPct", etiqueta: "Administración (% del CD)" },
  { clave: "imprevistosPct", etiqueta: "Imprevistos (% del CD)" },
  { clave: "ivaSobreUtilidadPct", etiqueta: "IVA (% sobre la utilidad)" },
];

const PARAMETROS_SEMAFORO = [
  { clave: "semaforoVerdeHastaPct", etiqueta: "Verde: desviación hasta (%)" },
  {
    clave: "semaforoAmarilloHastaPct",
    etiqueta: "Amarillo: desviación hasta (%)",
  },
];

export default function ParametrosEditor() {
  const parametros = useAppStore((s) => s.parametros);
  const tiposProyecto = useAppStore((s) => s.tiposProyecto);
  const consumoCombustible = useAppStore((s) => s.consumoCombustible);
  const setParametro = useAppStore((s) => s.setParametro);
  const setUtilidadTipo = useAppStore((s) => s.setUtilidadTipo);
  const setConsumo = useAppStore((s) => s.setConsumo);

  return (
    <section className="card card-border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body gap-6 p-4 sm:p-5">
        <h2 className="card-title text-base">Parámetros</h2>

        <div className="grid gap-6 xl:grid-cols-2">
          <section className="space-y-3 border-b border-base-300 pb-5 xl:border-b-0 xl:pb-0">
            <h3 className="text-sm font-semibold">
              Porcentajes de la cotización
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PARAMETROS_AIU.map((p) => (
                <fieldset key={p.clave} className="fieldset">
                  <legend className="fieldset-legend">{p.etiqueta}</legend>
                  <InputNumero
                    valor={parametros[p.clave]}
                    onChange={(v) => setParametro(p.clave, v)}
                    min="0"
                  />
                </fieldset>
              ))}
            </div>
          </section>

          <section className="space-y-3 border-b border-base-300 pb-5 xl:border-b-0 xl:pb-0">
            <h3 className="text-sm font-semibold">
              Utilidad según el tipo de proyecto (% del CD)
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {tiposProyecto.map((t) => (
                <fieldset key={t.id} className="fieldset">
                  <legend className="fieldset-legend">{t.nombre}</legend>
                  <InputNumero
                    valor={t.utilidadPct}
                    onChange={(v) => setUtilidadTipo(t.id, v)}
                    min="0"
                  />
                </fieldset>
              ))}
            </div>
          </section>

          <section className="space-y-3 border-b border-base-300 pb-5 xl:border-b-0 xl:pb-0">
            <h3 className="text-sm font-semibold">
              Consumo de combustible del compresor (galones por metro
              perforado)
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {consumoCombustible.map((c) => (
                <fieldset key={c.diametroPulgadas} className="fieldset">
                  <legend className="fieldset-legend">
                    Diámetro {c.diametroPulgadas}"
                  </legend>
                  <InputNumero
                    valor={c.galonesPorMetro}
                    onChange={(v) => setConsumo(c.diametroPulgadas, v)}
                    min="0"
                  />
                </fieldset>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="text-sm font-semibold">
              Semáforo del control de obra
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PARAMETROS_SEMAFORO.map((p) => (
                <fieldset key={p.clave} className="fieldset">
                  <legend className="fieldset-legend">{p.etiqueta}</legend>
                  <InputNumero
                    valor={parametros[p.clave]}
                    onChange={(v) => setParametro(p.clave, v)}
                  />
                </fieldset>
              ))}
            </div>
            <p className="text-sm text-base-content/65">
              Rojo: cualquier desviación mayor que el límite del amarillo.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
