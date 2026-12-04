import { create } from "zustand";
import { persist } from "zustand/middleware";
import datosIniciales from "../data/datosIniciales.json";

export const useAppStore = create(
  persist(
    (set) => ({
      // Estado inicial: contenido del JSON
      ...datosIniciales,

      // --- Actividad (metros, días, diámetro, tipo de proyecto) ---
      setActividad: (campo, valor) =>
        set((s) => ({ actividad: { ...s.actividad, [campo]: valor } })),

      // --- Parámetros (A, I, IVA, umbrales del semáforo) ---
      setParametro: (clave, valor) =>
        set((s) => ({ parametros: { ...s.parametros, [clave]: valor } })),

      // --- Utilidad por tipo de proyecto ---
      setUtilidadTipo: (tipoId, utilidadPct) =>
        set((s) => ({
          tiposProyecto: s.tiposProyecto.map((t) =>
            t.id === tipoId ? { ...t, utilidadPct } : t,
          ),
        })),

      // --- Consumo de combustible por diámetro ---
      setConsumo: (diametroPulgadas, galonesPorMetro) =>
        set((s) => ({
          consumoCombustible: s.consumoCombustible.map((c) =>
            c.diametroPulgadas === diametroPulgadas
              ? { ...c, galonesPorMetro }
              : c,
          ),
        })),

      // --- Catálogo: precio o vidaUtilM de un ítem ---
      setItemCatalogo: (itemId, campo, valor) =>
        set((s) => ({
          catalogo: s.catalogo.map((i) =>
            i.id === itemId ? { ...i, [campo]: valor } : i,
          ),
        })),

      // --- Líneas de la cotización (por posición) ---
      setLinea: (indice, patch) =>
        set((s) => ({
          lineas: s.lineas.map((l, i) =>
            i === indice ? { ...l, ...patch } : l,
          ),
        })),

      // --- Datos reales de obra ---
      setReal: (campo, valor) =>
        set((s) => ({ real: { ...s.real, [campo]: valor } })),

      setGastoReal: (rubroId, valor) =>
        set((s) => ({
          real: {
            ...s.real,
            gastosPorRubro: { ...s.real.gastosPorRubro, [rubroId]: valor },
          },
        })),

      // --- Volver a los datos del JSON ---
      reiniciar: () => set(datosIniciales),
    }),
    {
      name: "ethos-cotizador",
      version: 1,
      // Persistir solo los datos (las claves del JSON), nunca las acciones
      partialize: (state) =>
        Object.fromEntries(
          Object.keys(datosIniciales).map((k) => [k, state[k]]),
        ),
    },
  ),
);
