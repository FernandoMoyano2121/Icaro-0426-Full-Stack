import { useAuth } from "../hooks/useAuth";

export const Login = () => {
  const { usuario, handleNombre, handleLogin, handleLogout, nombre } =
    useAuth();
  return (
    <div>
      {usuario ? (
        <>
          <h1>Bienvenido {usuario}</h1>
          <button onClick={handleLogout}>logut</button>
        </>
      ) : (
        <>
          <form onSubmit={handleLogin}>
            <label htmlFor="">Nombre:</label>
            <input value={nombre} type="text" onChange={handleNombre} />
            <button type="submit">Ingresar</button>
          </form>
        </>
      )}
    </div>
  );
};
