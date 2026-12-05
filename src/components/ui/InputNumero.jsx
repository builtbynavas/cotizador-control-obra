import { useState, useEffect } from "react";

// Input numérico controlado. Entrega siempre un número a onChange.
// Mientras el usuario escribe, permite estados intermedios (campo vacío)
// sin enviar valores inválidos al store.
export default function InputNumero({
  valor,
  onChange,
  className = "",
  ...resto
}) {
  const [texto, setTexto] = useState(String(valor));

  // Si el valor cambia desde fuera (p. ej. "Restablecer datos"), el campo se resincroniza
  useEffect(() => {
    setTexto((previo) =>
      previo !== "" && Number(previo) === valor ? previo : String(valor),
    );
  }, [valor]);

  const handleChange = (e) => {
    const nuevo = e.target.value;
    setTexto(nuevo);
    if (nuevo !== "" && Number.isFinite(Number(nuevo))) {
      onChange(Number(nuevo));
    }
  };

  // Al salir del campo, si quedó vacío se restaura el último valor válido
  const handleBlur = () => setTexto(String(valor));

  return (
    <input
      type="number"
      step="any"
      className={`input input-bordered input-sm text-right tabular-nums ${className}`}
      value={texto}
      onChange={handleChange}
      onBlur={handleBlur}
      {...resto}
    />
  );
}
