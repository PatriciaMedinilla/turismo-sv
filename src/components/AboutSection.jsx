export default function AboutSection() {
  return (
    <section className="section container" id="proyecto">
      <div className="section-head">
        <span className="eyebrow">Sobre este proyecto</span>
        <h2>Un pasaporte digital para viajar por El Salvador</h2>
        <p>
          Esta aplicación consume datos en tiempo real desde una base de datos en Supabase
          (PostgreSQL) para mostrar el catálogo de centros turísticos, y permite a cualquier
          visitante registrar, editar o cancelar una reserva. Cada solicitud de lectura usa la
          Fetch API nativa, mientras que las escrituras (crear, actualizar, eliminar) se hacen
          con Axios, mostrando en todo momento estados claros de carga, éxito y error.
        </p>
      </div>
    </section>
  );
}
