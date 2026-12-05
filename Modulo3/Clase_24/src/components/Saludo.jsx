import React from "react";

//background-color
export const Saludo = ({ nombre, edad }) => {
  return (
    <div style={{ backgroundColor: "tomato" }}>
      <p style={{ color: "white" }}>
        Hola mi nombre es: {nombre} y tengo: {edad}
      </p>
    </div>
  );
};

/* export const Saludo = (props) => {
  return (
    <div>
      <p>
        Hola mi nombre es: {props.nombre} y tengo: {props.edad}
      </p>
    </div>
  );
}; */
