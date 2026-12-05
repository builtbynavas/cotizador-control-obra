import { useCalculos } from "../../store/useCalculos";
import { formatCOP, formatPct } from "../../lib/formato";

export default function ResumenControl() {
  const { control: c } = useCalculos();

  return (
    <section className="card card-border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body gap-4 p-4 sm:p-5">
        <h2 className="card-title text-base">Sobrecosto y utilidad real</h2>

        <table className="table table-sm">
          <tbody>
            <tr>
              <td>Sobrecosto frente a los costos directos presupuestados</td>
              <td className="whitespace-nowrap text-right tabular-nums">
                {formatCOP(c.sobrecosto)} ({formatPct(c.sobrecostoPct)})
              </td>
            </tr>
            <tr>
              <td>Imprevistos disponibles</td>
              <td className="whitespace-nowrap text-right tabular-nums">
                {formatCOP(c.imprevistos)}
              </td>
            </tr>
            <tr>
              <td>Sobrecosto cubierto con imprevistos</td>
              <td className="whitespace-nowrap text-right tabular-nums">
                {formatCOP(c.absorbidoPorImprevistos)}
              </td>
            </tr>
            <tr>
              <td>Utilidad perdida (sobrecosto que excede los imprevistos)</td>
              <td className="whitespace-nowrap text-right tabular-nums">
                {formatCOP(c.perdidaUtilidad)}
              </td>
            </tr>
            <tr>
              <td>Utilidad presupuestada</td>
              <td className="whitespace-nowrap text-right tabular-nums">
                {formatCOP(c.utilidadPresupuestada)}
              </td>
            </tr>
          </tbody>
        </table>

        <div className="mt-1 flex items-baseline justify-between gap-3 rounded-box border border-primary/25 bg-primary/10 p-4 text-primary-content">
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
