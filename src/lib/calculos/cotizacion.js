// Cantidad de una línea (cotización) según de qué depende (campo "base" del JSON)
function resolverCantidad(linea, actividad, consumoCombustible) {
  const { base, multiplicador } = linea;

  switch (base) {
    case "fija":
      return multiplicador;
    case "dias":
      return multiplicador * actividad.dias;
    case "metros":
      return multiplicador * actividad.metros;
    case "metrosPorConsumo": {
      const consumo = consumoCombustible.find(
        (c) => c.diametroPulgadas === actividad.diametroPulgadas,
      );
      if (!consumo) {
        throw new Error(
          `Sin consumo de combustible para el compresor de diámetro ${actividad.diametroPulgadas}"`,
        );
      }
      return multiplicador * actividad.metros * consumo.galonesPorMetro;
    }
    default:
      throw new Error(`Base de cantidad desconocida: ${base}`);
  }
}

// Costo de una línea (cotización). Si el ítem tiene vida útil, solo se cobra el desgaste.
function costoLinea(item, cantidad) {
  if (item.vidaUtilM > 0) return (item.precio * cantidad) / item.vidaUtilM;
  return item.precio * cantidad;
}

export function calcularCotizacion({
  actividad,
  catalogo,
  rubros,
  lineas,
  parametros,
  tiposProyecto,
  consumoCombustible,
}) {
  // 1. Subtotal de cada línea, acumulando por rubro
  const subtotalPorRubro = Object.fromEntries(rubros.map((r) => [r.id, 0]));

  const lineasCalculadas = lineas.map((linea) => {
    const item = catalogo.find((i) => i.id === linea.itemId);
    if (!item)
      throw new Error(`Ítem de catálogo no encontrado: ${linea.itemId}`);
    if (!(item.rubroId in subtotalPorRubro)) {
      throw new Error(`Rubro no encontrado: ${item.rubroId}`);
    }

    const cantidad = resolverCantidad(linea, actividad, consumoCombustible);
    const subtotal = costoLinea(item, cantidad);
    subtotalPorRubro[item.rubroId] += subtotal;

    return { itemId: item.id, rubroId: item.rubroId, cantidad, subtotal };
  });

  // 2. Subtotal por rubro (en el orden de "rubros") y costos directos
  const rubrosCalculados = rubros.map((r) => ({
    rubroId: r.id,
    subtotal: subtotalPorRubro[r.id],
  }));
  const cd = rubrosCalculados.reduce((suma, r) => suma + r.subtotal, 0);

  // 3. AIU e IVA (el IVA se aplica solo sobre la utilidad)
  const tipo = tiposProyecto.find((t) => t.id === actividad.tipoProyectoId);
  if (!tipo)
    throw new Error(
      `Tipo de proyecto no encontrado: ${actividad.tipoProyectoId}`,
    );

  const administracion = (cd * parametros.administracionPct) / 100;
  const imprevistos = (cd * parametros.imprevistosPct) / 100;
  const utilidad = (cd * tipo.utilidadPct) / 100;
  const iva = (utilidad * parametros.ivaSobreUtilidadPct) / 100;
  const total = cd + administracion + imprevistos + utilidad + iva;

  return {
    lineas: lineasCalculadas,
    rubros: rubrosCalculados,
    cd,
    administracion,
    imprevistos,
    utilidad,
    iva,
    total,
  };
}
