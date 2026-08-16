export default function ErrorState({ mensaje, onReintentar }) {
  return (
    <div className="state-box error-box" role="alert">
      <p><strong>No se pudo completar la operación.</strong></p>
      <p>{mensaje}</p>
      {onReintentar && (
        <button className="btn btn-mini" onClick={onReintentar}>Reintentar</button>
      )}
    </div>
  );
}
