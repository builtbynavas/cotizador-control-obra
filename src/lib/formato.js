const LOCALE = 'es-CO'

const pesos = new Intl.NumberFormat(LOCALE, {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 2,
  useGrouping: 'always', // sin esto, "es" omite el separador en números de 4 cifras
})

// Pesos colombianos sin decimales. Ej.: 26219276.8 → "$ 26.219.277"
export function formatCOP(valor) {
  return pesos.format(valor)
}

// Cantidades y rendimientos. Ej.: 17.142857 → "17,14"; 54 → "54"
export function formatNumero(valor, maxDecimales = 2) {
  return new Intl.NumberFormat(LOCALE, {
    maximumFractionDigits: maxDecimales,
    useGrouping: 'always',
  }).format(valor)
}

// Desviaciones, siempre con signo. Ej.: 8.0975 → "+8,10 %"; -2 → "-2,00 %"; 0 → "0,00 %"
// Los valores no finitos (por ejemplo ±Infinity de un rubro sin presupuesto) se muestran como "—"
export function formatPct(valor, decimales = 2) {
  if (!Number.isFinite(valor)) return '—'
  const numero = new Intl.NumberFormat(LOCALE, {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
    signDisplay: 'exceptZero',
  }).format(valor)
  return `${numero} %`
}