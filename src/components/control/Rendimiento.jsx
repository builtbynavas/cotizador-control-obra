import { useCalculos } from "../../store/useCalculos";
import { formatNumero, formatPct } from "../../lib/formato";

export default function Rendimiento() {
  const { control } = useCalculos();
  const { planeado, real, desviacionPct } = control.rendimiento;

  return (
    <section className="card card-border bg-base-100">
      <div className="card-body">
        <h2 className="card-title">Rendimiento</h2>

        <table className="table table-sm">
          <tbody>
            <tr>
              <td>Planeado</td>
              <td className="text-right">{formatNumero(planeado)} m/día</td>
            </tr>
            <tr>
              <td>Real</td>
              <td className="text-right">{formatNumero(real)} m/día</td>
            </tr>
            <tr className="font-semibold">
              <td>Desviación</td>
              <td className="text-right">{formatPct(desviacionPct)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
