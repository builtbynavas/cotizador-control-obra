import { useAppStore } from "../../store/useAppStore";
import { useCalculos } from "../../store/useCalculos";
import Semaforo from "./Semaforo";
import { formatCOP, formatPct } from "../../lib/formato";

export default function TablaControl() {
  const rubros = useAppStore((s) => s.rubros);
  const { control } = useCalculos();

  const nombreRubro = (rubroId) => rubros.find((r) => r.id === rubroId).nombre;

  return (
    <section className="card card-border bg-base-100">
      <div className="card-body">
        <h2 className="card-title">Presupuestado vs. real por rubro</h2>

        <div className="overflow-x-auto">
          <table className="table table-sm">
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
                  <td className="text-right">{formatCOP(r.presupuestado)}</td>
                  <td className="text-right">{formatCOP(r.real)}</td>
                  <td className="text-right">{formatCOP(r.difPesos)}</td>
                  <td className="text-right">{formatPct(r.difPct)}</td>
                  <td>
                    <Semaforo estado={r.estado} />
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="font-semibold">
                <td>Total</td>
                <td className="text-right">
                  {formatCOP(control.cdPresupuestado)}
                </td>
                <td className="text-right">{formatCOP(control.totalReal)}</td>
                <td className="text-right">{formatCOP(control.sobrecosto)}</td>
                <td className="text-right">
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
