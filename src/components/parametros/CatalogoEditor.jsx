import { useAppStore } from "../../store/useAppStore";
import InputNumero from "../ui/InputNumero";

export default function CatalogoEditor() {
  const catalogo = useAppStore((s) => s.catalogo);
  const rubros = useAppStore((s) => s.rubros);
  const setItemCatalogo = useAppStore((s) => s.setItemCatalogo);

  const nombreRubro = (rubroId) =>
    rubros.find((r) => r.id === rubroId)?.nombre ?? rubroId;

  return (
    <section className="card card-border bg-base-100">
      <div className="card-body">
        <h2 className="card-title">Catálogo de precios</h2>
        <p className="text-sm opacity-70">
          Única fuente de precios: al cambiar un valor aquí se recalculan la
          cotización y el control.
        </p>

        <div className="overflow-x-auto">
          <table className="table table-sm">
            <thead>
              <tr>
                <th>Ítem</th>
                <th>Rubro</th>
                <th>Unidad</th>
                <th>Precio unitario (COP)</th>
                <th>Vida útil (m)</th>
              </tr>
            </thead>
            <tbody>
              {catalogo.map((item) => (
                <tr key={item.id}>
                  <td>{item.nombre}</td>
                  <td>{nombreRubro(item.rubroId)}</td>
                  <td>{item.unidad}</td>
                  <td>
                    <InputNumero
                      valor={item.precio}
                      onChange={(v) => setItemCatalogo(item.id, "precio", v)}
                      min="0"
                      className="w-36"
                    />
                  </td>
                  <td>
                    {item.vidaUtilM !== undefined ? (
                      <InputNumero
                        valor={item.vidaUtilM}
                        onChange={(v) =>
                          setItemCatalogo(item.id, "vidaUtilM", v)
                        }
                        min="1"
                        className="w-28"
                      />
                    ) : (
                      <span className="opacity-40">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
