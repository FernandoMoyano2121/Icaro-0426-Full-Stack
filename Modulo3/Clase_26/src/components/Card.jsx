import React from "react";

export const card = ({ nombre, precio }) => {
  return (
    <article>
      <div>
        <h1>{nombre}</h1>
        <p>{precio}</p>
      </div>
    </article>
  );
};
