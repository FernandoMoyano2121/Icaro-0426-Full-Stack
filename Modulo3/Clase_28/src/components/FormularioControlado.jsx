import { useState } from "react";
import { Tarjeta } from "./Tarjeta";

export const FormularioControlado = () => {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [usuarios, setUsuarios] = useState([]);

  const handleSumbmit = (e) => {
    e.preventDefault();

    if (!nombre || !email || !password) {
      alert("Todos los campos se deben completar");
      return;
    }

    const nuevoUsuario = { id: Date.now(), nombre, email };
    setUsuarios([...usuarios, nuevoUsuario]);

    setNombre("");
    setEmail("");
    setPassword("");
  };

  return (
    <>
      <form onSubmit={handleSumbmit}>
        <div>
          <label htmlFor="nombre">Nombre: </label>
          <input
            id="nombre"
            type="text"
            value={nombre}
            placeholder="Ingresa tu nombre"
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <br />
        <div>
          <label htmlFor="email">Email: </label>
          <input
            id="email"
            type="email"
            value={email}
            placeholder="Ingresa tu email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <br />
        <div>
          <label htmlFor="password">Password: </label>
          <input
            id="password"
            type="password"
            value={password}
            placeholder="Ingresa tu contraseña"
            onChange={(e) => setPassword(e.target.value)}
          />
          {password.length > 0 && password.length <= 8 && (
            <p style={{ color: "red" }}>Te faltan {8 - password.length}</p>
          )}
        </div>

        <br />
        <div>
          <button type="submit">Enviar</button>
        </div>
      </form>

      {usuarios.map((usuario) => (
        <Tarjeta
          key={usuario.id}
          nombre={usuario.nombre}
          email={usuario.email}
        />
      ))}
    </>
  );
};
