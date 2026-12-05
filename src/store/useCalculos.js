import { useMemo } from "react";
import { useAppStore } from "./useAppStore";
import { calcularCotizacion } from "../lib/calculos/cotizacion";
import { calcularControl } from "../lib/calculos/control";

// Único punto donde el estado se convierte en resultados.
// Los componentes llaman a este hook y nunca calculan por su cuenta.
export function useCalculos() {
  const estado = useAppStore();

  return useMemo(() => {
    const cotizacion = calcularCotizacion(estado);
    const control = calcularControl(cotizacion, estado);
    return { cotizacion, control };
  }, [estado]);
}
