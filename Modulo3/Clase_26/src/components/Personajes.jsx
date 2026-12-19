import React, { useEffect, useState } from "react";

export const Personajes = () => {
  const [personajes, setPersonajes] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerPersonajes = async () => {
      try {
        const respuesta = await fetch(
          "https://thronesapi.com/api/v2/Characters",
        );
        const data = await respuesta.json();
        setPersonajes(data);
        setCargando(false);
      } catch (error) {
        console.error(`Error al cargar personaje`, error);
      }
    };
    obtenerPersonajes();
  }, []);

  return (
    <div>
      <h1>Personajes de la serie</h1>

      {cargando ? (
        <p>Cargando datos</p>
      ) : (
        <ul>
          {personajes.map((personaje) => (
            <li key={personaje.id}>
              <h3>{personaje.fullName}</h3>
              <img src={personaje.imageUrl} alt={personaje.fullName} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
