import { useForm } from "react-hook-form";

export const FormularioBasico = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm();

    const password = watch("password") || "";

  const onSubmit = ({ nombre, email }) => {
    console.log({ nombre, email });
    reset();
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* ---------------------------------- */}

        <div>
          <label htmlFor="nombre">Nombre: </label>
          <input
            id="nombre"
            type="text"
            placeholder="Ingresa tu nombre"
            {...register("nombre", {
              required: "El nombre es obligatorio",
              minLength: {
                value: 3,
                message: "Debe tener al menos 3 caracteres",
              },
            })}
          />
          {errors.nombre && (
            <p style={{ color: "red" }}>{errors.nombre.message}</p>
          )}
        </div>

        {/* ---------------------------------- */}

        <div>
          <label htmlFor="email">Email: </label>
          <input
            id="email"
            type="email"
            placeholder="Ingresa tu email"
            {...register("email", {
              required: "El email es obligatorio",
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "El formato del email no es valido",
              },
            })}
          />
          {errors.email && (
            <p style={{ color: "red" }}>{errors.email.message}</p>
          )}
        </div>

        {/* ---------------------------------- */}

        <div>
          <label htmlFor="password">Password: </label>
          <input
            id="password"
            type="password"
            placeholder="Ingresa tu contraseña"
            {...register("password", {
              required: "La contraseña es obligatoria",
              minLength: 8,
            })}
          />
          {password.length > 0 && password.length <= 8 && (
            <p style={{ color: "red" }}>
              Te faltan {8 - password.length} caracteres
            </p>
          )}
        </div>

        <button type="submit">Enviar</button>
      </form>
    </>
  );
};
