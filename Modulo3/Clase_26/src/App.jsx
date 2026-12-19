import Alumnos from "./components/Alumnos";
import { Boton } from "./components/Boton";
import { ConditionalRenderDemo } from "./components/ConditionalRenderDemo";
import { Formulario } from "./components/Formulario";
import { Personajes } from "./components/Personajes";

const alumnos = [
  { id: 1, nombre: "Ana García" },
  { id: 2, nombre: "Luis Martínez" },
  { id: 3, nombre: "Sofía Rodríguez" },
  { id: 4, nombre: "Mateo López" },
  { id: 5, nombre: "Valentina Pérez" },
  { id: 6, nombre: "Diego Sánchez" },
  { id: 7, nombre: "Camila Torres" },
  { id: 8, nombre: "Tomás Ramírez" },
  { id: 9, nombre: "Lucía Flores" },
  { id: 10, nombre: "Benjamín Castro" },
];

function App() {
  return (
    <>
      {/*  <Formulario /> */}
      <br />
      <br />
      {/*    <Boton /> */}
      {/* <ConditionalRenderDemo /> */}
      {/*  <Alumnos alumnos={alumnos} /> */}

      <Personajes />
    </>
  );
}

export default App;
