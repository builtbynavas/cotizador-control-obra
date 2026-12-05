import { useAppStore } from "../../store/useAppStore";
import { useCalculos } from "../../store/useCalculos";
import Semaforo from "./Semaforo";
import { formatCOP, formatPct } from "../../lib/formato";

export default function TablaControl() {
  const rubros = useAppStore((s) => s.rubros);
  const { control } = useCalculos();

  const nombreRubro = (rubroId) => rubros.find((r) => r.id === rubroId).nombre;

  return (
    <section className="card card-border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body gap-4 p-4 sm:p-5">
        <h2 className="card-title text-base">Presupuestado vs. real por rubro</h2>

        <div className="overflow-x-auto rounded-box border border-base-300">
          <table className="table table-sm min-w-205">
            <thead>
              <tr>
                <th>Rubro</th>
                <th className="text-right">Presupuestado</th>
                <th className="text-right">Real</th>
                <th className="text-right">Diferencia</th>
                <th className="text-right">Desviación</th>
                <th>Semáforo</th>
              </tr>
            </thead>
            <tbody>
              {control.rubros.map((r) => (
                <tr key={r.rubroId}>
                  <td>{nombreRubro(r.rubroId)}</td>
                  <td className="whitespace-nowrap text-right tabular-nums">
                    {formatCOP(r.presupuestado)}
                  </td>
                  <td className="whitespace-nowrap text-right tabular-nums">
                    {formatCOP(r.real)}
                  </td>
                  <td className="whitespace-nowrap text-right tabular-nums">
                    {formatCOP(r.difPesos)}
                  </td>
                  <td className="whitespace-nowrap text-right tabular-nums">
                    {formatPct(r.difPct)}
                  </td>
                  <td>
                    <Semaforo estado={r.estado} />
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="font-semibold">
                <td>Total</td>
                <td className="whitespace-nowrap text-right tabular-nums">
                  {formatCOP(control.cdPresupuestado)}
                </td>
                <td className="whitespace-nowrap text-right tabular-nums">
                  {formatCOP(control.totalReal)}
                </td>
                <td className="whitespace-nowrap text-right tabular-nums">
                  {formatCOP(control.sobrecosto)}
                </td>
                <td className="whitespace-nowrap text-right tabular-nums">
                  {formatPct(control.sobrecostoPct)}
                </td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  );
}
