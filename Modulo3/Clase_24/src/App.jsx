/* export const ComponenteHijo = (props) => {
  return (
    <>
      <div>{props.saludo}</div>
      <p>{props.edad}</p>
    </>
  );
}; */

import { Contador } from "./components/Contador";
import { Saludo } from "./components/Saludo";

export const ComponenteHijo = ({ saludo, edad }) => {
  return (
    <>
      <div>{saludo}</div>
      <p>{edad}</p>
    </>
  );
};

function App() {
  return (
    <>
      <ComponenteHijo saludo="Hola alumnos!" edad={15} />
      <Saludo nombre="Luka" edad={20} />
      <Contador />
    </>
  );
}

export default App;
