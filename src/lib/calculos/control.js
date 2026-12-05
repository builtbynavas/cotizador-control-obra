// División segura: si el divisor es 0, devuelve 0
function dividir(a, b) {
  return b === 0 ? 0 : a / b;
}

// Semáforo según la desviación porcentual de un rubro
function clasificarSemaforo(difPct, parametros) {
  if (difPct <= parametros.semaforoVerdeHastaPct) return "verde";
  if (difPct <= parametros.semaforoAmarilloHastaPct) return "amarillo";
  return "rojo";
}

export function calcularControl(
  cotizacion,
  { real, rubros, parametros, actividad },
) {
  // 1. Presupuestado vs. real, rubro por rubro
  const rubrosControl = rubros.map((rubro) => {
    const presupuestado = cotizacion.rubros.find(
      (r) => r.rubroId === rubro.id,
    ).subtotal;
    const gastoReal = real.gastosPorRubro[rubro.id];
    const difPesos = gastoReal - presupuestado;

    // Si no había presupuesto, cualquier gasto es desviación "infinita"
    let difPct;
    if (presupuestado === 0) {
      difPct = difPesos === 0 ? 0 : difPesos > 0 ? Infinity : -Infinity;
    } else {
      difPct = (difPesos * 100) / presupuestado;
    }

    return {
      rubroId: rubro.id,
      presupuestado,
      real: gastoReal,
      difPesos,
      difPct,
      estado: clasificarSemaforo(difPct, parametros),
    };
  });

  // 2. Sobrecosto total frente a los costos directos presupuestados
  const cdPresupuestado = cotizacion.cd;
  const totalReal = rubrosControl.reduce((suma, r) => suma + r.real, 0);
  const sobrecosto = totalReal - cdPresupuestado;
  const sobrecostoPct = dividir(sobrecosto * 100, cdPresupuestado);

  // 3. Utilidad real: el sobrecosto se cubre primero con imprevistos
  const imprevistos = cotizacion.imprevistos;
  const absorbidoPorImprevistos = Math.min(
    Math.max(sobrecosto, 0),
    imprevistos,
  );
  const perdidaUtilidad = Math.max(0, sobrecosto - imprevistos);
  const utilidadPresupuestada = cotizacion.utilidad;
  const utilidadReal = utilidadPresupuestada - perdidaUtilidad;

  // 4. Rendimiento (metros por día)
  const planeado = dividir(actividad.metros, actividad.dias);
  const realRend = dividir(real.metros, real.dias);
  const desviacionPct = dividir((realRend - planeado) * 100, planeado);

  return {
    rubros: rubrosControl,
    cdPresupuestado,
    totalReal,
    sobrecosto,
    sobrecostoPct,
    imprevistos,
    absorbidoPorImprevistos,
    perdidaUtilidad,
    utilidadPresupuestada,
    utilidadReal,
    rendimiento: { planeado, real: realRend, desviacionPct },
  };
}
