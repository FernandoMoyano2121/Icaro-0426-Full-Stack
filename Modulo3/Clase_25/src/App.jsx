import { useState } from "react";
import { ContadorConUseEffect } from "./components/ContadorConUseEffect";
import { Temporizador } from "./components/Temporizador";
import { Fetch } from "./components/Fetch";
import { Axios } from "./components/Axios";

export const App = () => {
  /*  const [visible, setVisible] = useState(true); */

  return (
    <>
      {/* <button onClick={() => setVisible(!visible)}>
        {visible ? "Ocultar" : "mostrar"}
      </button>
      {visible && <Temporizador />} */}
      {/*  <Fetch /> */}
      <Axios />
    </>
  );
};
