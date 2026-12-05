import { useAppStore } from "../../store/useAppStore";
import { useCalculos } from "../../store/useCalculos";
import { formatCOP, formatNumero } from "../../lib/formato";

export default function ResumenCotizacion() {
  const rubros = useAppStore((s) => s.rubros);
  const parametros = useAppStore((s) => s.parametros);
  const tiposProyecto = useAppStore((s) => s.tiposProyecto);
  const tipoProyectoId = useAppStore((s) => s.actividad.tipoProyectoId);
  const { cotizacion: q } = useCalculos();

  const tipo = tiposProyecto.find((t) => t.id === tipoProyectoId);

  return (
    <section className="card card-border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body gap-4 p-4 sm:p-5">
        <h2 className="card-title text-base">Resumen de la cotización</h2>

        <table className="table table-sm">
          <tbody>
            {rubros.map((rubro) => (
              <tr key={rubro.id}>
                <td>{rubro.nombre}</td>
                <td className="whitespace-nowrap text-right tabular-nums">
                  {formatCOP(
                    q.rubros.find((r) => r.rubroId === rubro.id).subtotal,
                  )}
                </td>
              </tr>
            ))}
            <tr className="font-semibold">
              <td>Costos directos (CD)</td>
              <td className="whitespace-nowrap text-right tabular-nums">
                {formatCOP(q.cd)}
              </td>
            </tr>
            <tr>
              <td>
                Administración ({formatNumero(parametros.administracionPct)} %
                del CD)
              </td>
              <td className="whitespace-nowrap text-right tabular-nums">
                {formatCOP(q.administracion)}
              </td>
            </tr>
            <tr>
              <td>
                Imprevistos ({formatNumero(parametros.imprevistosPct)} % del CD)
              </td>
              <td className="whitespace-nowrap text-right tabular-nums">
                {formatCOP(q.imprevistos)}
              </td>
            </tr>
            <tr>
              <td>Utilidad ({formatNumero(tipo.utilidadPct)} % del CD)</td>
              <td className="whitespace-nowrap text-right tabular-nums">
                {formatCOP(q.utilidad)}
              </td>
            </tr>
            <tr>
              <td>
                IVA ({formatNumero(parametros.ivaSobreUtilidadPct)} % sobre la
                utilidad)
              </td>
              <td className="whitespace-nowrap text-right tabular-nums">
                {formatCOP(q.iva)}
              </td>
            </tr>
          </tbody>
        </table>

        <div className="mt-1 flex items-baseline justify-between gap-3 rounded-box border border-primary/25 bg-primary/10 p-4 text-primary-content">
          <span className="text-lg font-semibold">Valor total</span>
          <span className="text-2xl font-bold">{formatCOP(q.total)}</span>
        </div>
      </div>
    </section>
  );
}
