const Alumnos = ({ alumnos }) => {
  return (
    <div>
      <ul>
        {alumnos.map((alumno) => (
          <li key={alumno.id}>{alumno.nombre}</li>
        ))}
      </ul>
    </div>
  );
};

export default Alumnos;
