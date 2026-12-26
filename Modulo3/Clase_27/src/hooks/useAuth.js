import { useState } from "react";

export const useAuth = () => {
  const [usuario, setUsuario] = useState(null);
  const [nombre, setNombre] = useState("");

  const handleNombre = (evento) => {
    setNombre(evento.target.value);
  };

  const handleLogin = (evento) => {
    evento.preventDefault();
    const nombreIngresado = nombre.trim();
    if (nombreIngresado) {
      setUsuario(nombreIngresado);
    }
  };

  const handleLogout = () => {
    setUsuario(null);
    setNombre("");
  };

  return { usuario, handleNombre, handleLogin, handleLogout, nombre };
};
