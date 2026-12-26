export const Tarjeta = ({ nombre, email }) => {
  return (
    <>
      <div
        style={{
          border: "1px solid gray",
          borderRadius: "8px",
          padding: "16px",
        }}
      >
        <h2>{nombre}</h2>
        <p>{email}</p>
      </div>
    </>
  );
};
