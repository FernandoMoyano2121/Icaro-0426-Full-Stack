import { useState } from "react";

export const Formulario = () => {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");

  const manejarEnvioFormulario = (event) => {
    event.preventDefault();
    console.log("Formulario enviado:", { nombre, edad });

    setNombre("");
    setEdad("");
  };

  return (
    <form onSubmit={manejarEnvioFormulario}>
      <label>Nombre:</label>
      <input
        type="text"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <br />
      <label>Edad: </label>
      <input
        type="number"
        value={edad}
        onChange={(e) => setEdad(e.target.value)}
      />
      <br />
      <button type="submit">Enviar</button>
      {nombre && <p>Hola, {nombre}</p>}
    </form>
  );
};
