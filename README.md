# Cotizador y Control de Obra — Reto Técnico Ethos IA Consultores  
  
Sistema web interactivo para calcular cotizaciones de obras de ingeniería  
geotécnica (esquema **AIU + IVA sobre la utilidad**) y realizar el **control  
financiero y de rendimiento** comparando lo presupuestado contra la ejecución real.  
  
## Stack Tecnológico  
  
- **Frontend:** React 19 + Vite  
- **Estado global y persistencia:** Zustand (`persist` en `localStorage`)  
- **Estilos:** Tailwind CSS 4 + DaisyUI  
- **Linting:** oxlint  
- **Gestor de paquetes:** pnpm  
  
## Arquitectura  
  
## Arquitectura

Aplicación frontend-only en cuatro capas: datos (un JSON como única fuente de verdad), estado (Zustand con persistencia en LocalStorage, que guarda solo entradas), cálculo (funciones puras en JavaScript, independientes de React) y vistas (que solo muestran resultados). Esta separación evita valores quemados y datos duplicados, hace que todo se recalcule solo al editar cualquier parámetro, y mantiene la solución simple, sin capas que el reto no pide.
  
### Flujo de datos  
  
datosIniciales.json → useAppStore (Zustand + persist)
→ useCalculos (useMemo)
→ calcularCotizacion() / calcularControl()
→ Componentes (solo renderizan)

  
Los componentes **nunca calculan por su cuenta**: llaman a `useCalculos()` y  
muestran los resultados memoizados.  
  
## Reglas de negocio implementadas  
  
### Cotización (`src/lib/calculos/cotizacion.js`)  
  
- **Cantidad por línea** según su `base`: `fija`, `dias`, `metros` o  
  `metrosPorConsumo` (combustible del compresor según diámetro en pulgadas).  
- **Vida útil:** si un ítem tiene `vidaUtilM > 0`, se cobra solo el desgaste  
  proporcional: `precio × cantidad / vidaUtilM`.  
- **Esquema AIU** sobre costos directos (CD):  
  - Administración = CD × `administracionPct`  
  - Imprevistos = CD × `imprevistosPct`  
  - Utilidad = CD × `utilidadPct` (según tipo de proyecto)  
  - **IVA solo sobre la utilidad** (norma colombiana para servicios)  
- Validación fail-fast: ítem inexistente, rubro desconocido o diámetro sin  
  consumo configurado lanzan errores descriptivos.  
  
### Control de obra (`src/lib/calculos/control.js`)  
  
- **Presupuestado vs. real por rubro** con diferencia en pesos y porcentaje.  
  Si el presupuesto es 0, cualquier gasto es desviación infinita.  
- **Semáforo configurable:** verde/amarillo/rojo según umbrales editables  
  (`semaforoVerdeHastaPct`, `semaforoAmarilloHastaPct`).  
- **Utilidad real en cascada:** el sobrecosto se absorbe primero con  
  imprevistos; solo el exceso descuenta la utilidad.  
- **Rendimiento:** metros/día planeado vs. real, con división segura  
  (devuelve 0 si el divisor es 0).  
  
## Instalación y ejecución  
  
Requisitos: Node.js 18+ y pnpm.  
  
```bash  
git clone https://github.com/builtbynavas/cotizador-control-obra  
cd cotizador-control-obra  
pnpm install  
pnpm dev        # http://localhost:5173