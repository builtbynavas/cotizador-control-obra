# Cotizador y Control de Obra — Reto Técnico Ethos IA Consultores

Sistema web interactivo para calcular cotizaciones de obras de ingeniería geotécnica (con esquema AIU + IVA sobre utilidad) y realizar el control financiero y de rendimiento comparando lo presupuestado contra la ejecución real.

## Stack Tecnológico

* **Frontend:** React + Vite
* **Estado Global y Persistencia:** Zustand (`persist` en `localStorage`)
* **Estilos e Interfaz:** Tailwind CSS + DaisyUI
* **Arquitectura:** Motor de cálculo puro desacoplado de la vista (`cotizacion.js` y `control.js`) + fuente única de datos (`datosIniciales.json`)

## Instalación y Ejecución Local

1. Clonar el repositorio:
   ```bash
   git clone [<URL_DEL_REPOSITORIO>](https://github.com/builtbynavas/cotizador-control-obra)
   cd [<NOMBRE_DE_LA_CARPETA>](https://github.com/builtbynavas/cotizador-control-obra)
