// Las clases están escritas completas para que Tailwind las detecte
const ESTILOS = {
  verde: { clase: "badge-success", texto: "Verde" },
  amarillo: { clase: "badge-warning", texto: "Amarillo" },
  rojo: { clase: "badge-error", texto: "Rojo" },
}

export default function Semaforo({ estado }) {
  const { clase, texto } = ESTILOS[estado]
  return <span className={`badge w-25 badge-soft ${clase}`}>{texto}</span>
}