export default function LoadingState({ mensaje = 'Cargando información…' }) {
  return (
    <div className="state-box" role="status" aria-live="polite">
      <div className="spinner" />
      <p>{mensaje}</p>
    </div>
  );
}
