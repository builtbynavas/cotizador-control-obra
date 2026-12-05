import { useCalculos } from "../../store/useCalculos";
import { formatNumero, formatPct } from "../../lib/formato";

export default function Rendimiento() {
  const { control } = useCalculos();
  const { planeado, real, desviacionPct } = control.rendimiento;

  return (
    <section className="card card-border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body gap-4 p-4 sm:p-5">
        <h2 className="card-title text-base">Rendimiento</h2>

        <table className="table table-sm">
          <tbody>
            <tr>
              <td>Planeado</td>
              <td className="whitespace-nowrap text-right tabular-nums">
                {formatNumero(planeado)} m/día
              </td>
            </tr>
            <tr>
              <td>Real</td>
              <td className="whitespace-nowrap text-right tabular-nums">
                {formatNumero(real)} m/día
              </td>
            </tr>
            <tr className="font-semibold">
              <td>Desviación</td>
              <td className="whitespace-nowrap text-right tabular-nums">
                {formatPct(desviacionPct)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
