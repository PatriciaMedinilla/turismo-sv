export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="brand" style={{ color: '#fff' }}>
          <span className="brand-mark" aria-hidden="true" />
          Rutas de El Salvador
        </div>
        <small>Proyecto académico · React + Supabase · {new Date().getFullYear()}</small>
      </div>
    </footer>
  );
}
