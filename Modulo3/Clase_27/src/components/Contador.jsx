import { useContador } from "../hooks/useContador";

export const Contador = () => {
  const { increment, decrement, reset, numero } = useContador(0);
  return (
    <div>
      <div>Contador: {numero}</div>
      <button onClick={decrement}>Decrementar</button>
      <button onClick={reset}>Resetear</button>
      <button onClick={increment}>Increment</button>
    </div>
  );
};
