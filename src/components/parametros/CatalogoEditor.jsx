import { useAppStore } from "../../store/useAppStore";
import InputNumero from "../ui/InputNumero";

export default function CatalogoEditor() {
  const catalogo = useAppStore((s) => s.catalogo);
  const rubros = useAppStore((s) => s.rubros);
  const setItemCatalogo = useAppStore((s) => s.setItemCatalogo);

  const nombreRubro = (rubroId) =>
    rubros.find((r) => r.id === rubroId)?.nombre ?? rubroId;

  return (
    <section className="card card-border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body gap-4 p-4 sm:p-5">
        <h2 className="card-title text-base">Catálogo de precios</h2>
        <p className="text-sm text-base-content/65">
          Única fuente de precios: al cambiar un valor aquí se recalculan la
          cotización y el control.
        </p>

        <div className="overflow-x-auto rounded-box border border-base-300">
          <table className="table table-sm min-w-[720px]">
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
                      <span className="text-base-content/40">—</span>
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
