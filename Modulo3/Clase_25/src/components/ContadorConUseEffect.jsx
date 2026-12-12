import { useEffect, useState } from "react";

export const ContadorConUseEffect = () => {
  const [contador, setContador] = useState(0);

  useEffect(() => {
    console.log(`valor actual del contador: ${contador}`);
  }, [contador]);

  function handleContador() {
    setContador(contador + 1);
  }

  return (
    <div>
      {/* <button onClick={() => setContador(contador + 1)}>Incremenentar</button> */}
      <button onClick={handleContador}>Incremenentar</button>
    </div>
  );
};
