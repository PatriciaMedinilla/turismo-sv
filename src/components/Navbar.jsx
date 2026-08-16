export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true" />
          Rutas de El Salvador
        </div>
        <nav className="nav-links">
          <a href="#catalogo">Catálogo</a>
          <a href="#reservar">Reservar</a>
          <a href="#mis-reservas">Mis reservas</a>
        </nav>
        <a href="#reservar" className="btn btn-primary">Reservar visita</a>
      </div>
    </header>
  );
}
