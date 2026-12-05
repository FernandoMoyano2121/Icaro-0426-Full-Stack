import React, { useState } from "react";

export const Contador = () => {
  //const [estado, funcionQueModificaElEstado ] = useState(valorInicial);

  const [numero, setNumero] = useState(0);

  function handleIncrement() {
    setNumero(numero + 1);
  }

  function handleDecrement() {
    setNumero(numero - 1);
  }

  function handleReset() {
    setNumero(0);
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        alignItems: "center",
      }}
    >
      {/* OPCION 1 */}
      {/* <button onClick={() => setNumero(numero - 1)}>-1</button> */}

      <div>
        <p style={{ fontWeight: "bold" }}>{numero}</p>
      </div>

      {/* OPCION 2 */}
      <div style={{ display: "flex", justifyContent: "center", gap: "1rem" }}>
        <button
          style={{
            backgroundColor: "red",
            border: "none",
            padding: "10px",
            borderRadius: "8px",
          }}
          onClick={handleDecrement}
        >
          -1
        </button>

        <button
          onClick={handleIncrement}
          style={{
            backgroundColor: "green",
            border: "none",
            padding: "10px",
            borderRadius: "8px",
          }}
        >
          +1
        </button>
        {/* <button onClick={() => setNumero(numero + 1)}>+1</button> */}

        <button
          onClick={handleReset}
          style={{
            backgroundColor: "gray",
            border: "none",
            padding: "10px",
            borderRadius: "8px",
          }}
        >
          Resetear
        </button>
        {/* <button onClick={() => setNumero(0)}>Resetear</button> */}
      </div>
    </div>
  );
};
