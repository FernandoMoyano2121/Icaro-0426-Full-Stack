import { useState } from "react";

export const ConditionalRenderDemo = () => {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div
      style={{
        backgroundColor: "beige",
        fontFamily: "Sans serif",
        padding: "1rem",
      }}
    >
      <h3>Ejemplo de renderizado condicional</h3>

      {loggedIn ? (
        <p style={{ color: "green" }}>Bienvenido!</p>
      ) : (
        <p style={{ color: "red" }}>Por favor inicia sesión</p>
      )}

      <button onClick={() => setLoggedIn(!loggedIn)}>
        {loggedIn ? "Cerrar sesion" : "Iniciar Sesion"}
      </button>
    </div>
  );
};
