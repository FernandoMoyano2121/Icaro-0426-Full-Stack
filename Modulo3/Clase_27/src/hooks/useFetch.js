import { useEffect, useState } from "react";

export const useFetch = (url) => {
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const respuesta = await fetch(url);
        const data = await respuesta.json();
        setDatos(data);
      } catch (error) {
        console.log(error);
        setError(error);
      } finally {
        setCargando(false);
      }
    };

    obtenerDatos();
  }, [url]);

  return { datos, cargando, error };
};
