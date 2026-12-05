import { Fragment } from "react";
import { useAppStore } from "../../store/useAppStore";
import { useCalculos } from "../../store/useCalculos";
import InputNumero from "../ui/InputNumero";
import { formatCOP, formatNumero } from "../../lib/formato";

// Textos de interfaz que explican cada tipo de "base" del JSON
const ETIQUETA_BASE = {
  fija: "Cantidad fija",
  dias: "× días de la actividad",
  metros: "× metros de la actividad",
  metrosPorConsumo: "× metros × consumo por metro del diámetro",
};

export default function LineasTable() {
  const catalogo = useAppStore((s) => s.catalogo);
  const rubros = useAppStore((s) => s.rubros);
  const lineas = useAppStore((s) => s.lineas);
  const setLinea = useAppStore((s) => s.setLinea);
  const { cotizacion } = useCalculos();

  // Une cada resultado con su línea y su ítem, conservando la posición original
  const filas = cotizacion.lineas.map((calc, indice) => ({
    indice,
    calc,
    linea: lineas[indice],
    item: catalogo.find((i) => i.id === calc.itemId),
  }));

  return (
    <section className="card card-border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body gap-4 p-4 sm:p-5">
        <h2 className="card-title text-base">Detalle por rubro</h2>

        <div className="overflow-x-auto rounded-box border border-base-300">
          <table className="table table-sm min-w-[980px]">
            <thead>
              <tr>
                <th>Ítem</th>
                <th>Unidad</th>
                <th>Factor / cantidad</th>
                <th>Cómo se calcula</th>
                <th className="text-right">Cantidad</th>
                <th className="text-right">Precio unitario</th>
                <th className="text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {rubros.map((rubro) => {
                const filasRubro = filas.filter(
                  (f) => f.calc.rubroId === rubro.id,
                );
                if (filasRubro.length === 0) return null;
                const subtotalRubro = cotizacion.rubros.find(
                  (r) => r.rubroId === rubro.id,
                ).subtotal;

                return (
                  <Fragment key={rubro.id}>
                    <tr className="bg-base-200 font-semibold">
                      <td colSpan={6}>{rubro.nombre}</td>
                      <td className="whitespace-nowrap text-right tabular-nums">
                        {formatCOP(subtotalRubro)}
                      </td>
                    </tr>
                    {filasRubro.map(({ indice, calc, linea, item }) => (
                      <tr key={indice}>
                        <td>{item.nombre}</td>
                        <td>{item.unidad}</td>
                        <td>
                          <InputNumero
                            valor={linea.multiplicador}
                            onChange={(v) =>
                              setLinea(indice, { multiplicador: v })
                            }
                            min="0"
                            className="w-24"
                          />
                        </td>
                        <td className="text-sm text-base-content/65">
                          {ETIQUETA_BASE[linea.base]}
                          {item.vidaUtilM > 0 &&
                            ` · se cobra solo el desgaste (vida útil ${formatNumero(item.vidaUtilM)} m)`}
                        </td>
                        <td className="whitespace-nowrap text-right tabular-nums">
                          {formatNumero(calc.cantidad)}
                        </td>
                        <td className="whitespace-nowrap text-right tabular-nums">
                          {formatCOP(item.precio)}
                        </td>
                        <td className="whitespace-nowrap text-right tabular-nums">
                          {formatCOP(calc.subtotal)}
                        </td>
                      </tr>
                    ))}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
