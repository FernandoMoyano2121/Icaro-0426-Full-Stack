export const Boton = () => {
  function manejarClick() {
    alert("Hola!");
  }

  return <button onClick={manejarClick}>Click</button>;

  {
    /* <button onClick={() => alert("Hola!")}>Click</button> */
  }
};
