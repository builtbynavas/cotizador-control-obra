import { useAppStore } from './store/useAppStore'
import { useCalculos } from './store/useCalculos'
import { formatCOP, formatPct, formatNumero } from './lib/formato'

export default function App() {
  const diametro = useAppStore((s) => s.actividad.diametroPulgadas)
  const setActividad = useAppStore((s) => s.setActividad)
  const reiniciar = useAppStore((s) => s.reiniciar)
  const { cotizacion, control } = useCalculos()

  return (
    <div className="p-6 space-y-3">
      <p>Diámetro: {diametro}"</p>
      <p>Total: {formatCOP(cotizacion.total)}</p>
      <p>Utilidad real: {formatCOP(control.utilidadReal)}</p>
      <p>
        Rendimiento: {formatNumero(control.rendimiento.real)} m/día (
        {formatPct(control.rendimiento.desviacionPct)})
      </p>
      <div className="flex gap-2">
        {[3, 4, 6].map((d) => (
          <button
            key={d}
            className="btn btn-primary"
            onClick={() => setActividad('diametroPulgadas', d)}
          >
            {d}"
          </button>
        ))}
        <button className="btn" onClick={reiniciar}>Reiniciar</button>
      </div>
    </div>
  )
}