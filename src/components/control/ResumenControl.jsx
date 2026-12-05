import { useCalculos } from "../../store/useCalculos";
import { formatCOP, formatPct } from "../../lib/formato";

export default function ResumenControl() {
  const { control: c } = useCalculos();

  return (
    <section className="card card-border bg-base-100">
      <div className="card-body">
        <h2 className="card-title">Sobrecosto y utilidad real</h2>

        <table className="table table-sm">
          <tbody>
            <tr>
              <td>Sobrecosto frente a los costos directos presupuestados</td>
              <td className="text-right">
                {formatCOP(c.sobrecosto)} ({formatPct(c.sobrecostoPct)})
              </td>
            </tr>
            <tr>
              <td>Imprevistos disponibles</td>
              <td className="text-right">{formatCOP(c.imprevistos)}</td>
            </tr>
            <tr>
              <td>Sobrecosto cubierto con imprevistos</td>
              <td className="text-right">
                {formatCOP(c.absorbidoPorImprevistos)}
              </td>
            </tr>
            <tr>
              <td>Utilidad perdida (sobrecosto que excede los imprevistos)</td>
              <td className="text-right">{formatCOP(c.perdidaUtilidad)}</td>
            </tr>
            <tr>
              <td>Utilidad presupuestada</td>
              <td className="text-right">
                {formatCOP(c.utilidadPresupuestada)}
              </td>
            </tr>
          </tbody>
        </table>

        <div className="mt-2 flex items-baseline justify-between rounded-box bg-primary p-4 text-primary-content">
          <span className="text-lg font-semibold">
            Utilidad real (antes de IVA)
          </span>
          <span className="text-2xl font-bold">
            {formatCOP(c.utilidadReal)}
          </span>
        </div>
      </div>
    </section>
  );
}
