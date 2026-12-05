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
    <section className="card card-border bg-base-100">
      <div className="card-body">
        <h2 className="card-title">Resumen de la cotización</h2>

        <table className="table table-sm">
          <tbody>
            {rubros.map((rubro) => (
              <tr key={rubro.id}>
                <td>{rubro.nombre}</td>
                <td className="text-right">
                  {formatCOP(
                    q.rubros.find((r) => r.rubroId === rubro.id).subtotal,
                  )}
                </td>
              </tr>
            ))}
            <tr className="font-semibold">
              <td>Costos directos (CD)</td>
              <td className="text-right">{formatCOP(q.cd)}</td>
            </tr>
            <tr>
              <td>
                Administración ({formatNumero(parametros.administracionPct)} %
                del CD)
              </td>
              <td className="text-right">{formatCOP(q.administracion)}</td>
            </tr>
            <tr>
              <td>
                Imprevistos ({formatNumero(parametros.imprevistosPct)} % del CD)
              </td>
              <td className="text-right">{formatCOP(q.imprevistos)}</td>
            </tr>
            <tr>
              <td>Utilidad ({formatNumero(tipo.utilidadPct)} % del CD)</td>
              <td className="text-right">{formatCOP(q.utilidad)}</td>
            </tr>
            <tr>
              <td>
                IVA ({formatNumero(parametros.ivaSobreUtilidadPct)} % sobre la
                utilidad)
              </td>
              <td className="text-right">{formatCOP(q.iva)}</td>
            </tr>
          </tbody>
        </table>

        <div className="mt-2 flex items-baseline justify-between rounded-box bg-primary p-4 text-primary-content">
          <span className="text-lg font-semibold">Valor total</span>
          <span className="text-2xl font-bold">{formatCOP(q.total)}</span>
        </div>
      </div>
    </section>
  );
}
