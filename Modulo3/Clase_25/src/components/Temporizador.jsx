import { useEffect } from "react";

export const Temporizador = () => {
  useEffect(() => {
    const intervalo = setInterval(() => {
      console.log("Efecto activo");
    }, 1000);

    return () => {
      clearInterval(intervalo);
      console.log("Componente desmontado");
    };
  }, []);

  return <div>Revisar la consola....</div>;
};
