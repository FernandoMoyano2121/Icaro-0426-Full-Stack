import { useState } from "react";

export const useContador = (numeroInicial) => {
  const [numero, setNumero] = useState(numeroInicial);

  const increment = () => setNumero(numero + 1);
  const decrement = () => setNumero(numero - 1);
  const reset = () => setNumero(numeroInicial);

  return { increment, decrement, reset, numero };
};
