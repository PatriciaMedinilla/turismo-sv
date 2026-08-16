import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import CentrosGrid from './components/CentrosGrid';
import ReservaForm from './components/ReservaForm';
import ReservasList from './components/ReservasList';
import Footer from './components/Footer';

export default function App() {
  const [centroSeleccionado, setCentroSeleccionado] = useState(null);
  const [totalCentros, setTotalCentros] = useState(null);
  const [refrescarSenal, setRefrescarSenal] = useState(0);

  return (
    <>
      <Navbar />
      <Hero totalCentros={totalCentros} />
      <AboutSection />

      <section className="section container" id="catalogo">
        <div className="section-head">
          <span className="eyebrow">Catálogo</span>
          <h2>Centros turísticos disponibles</h2>
          <p>Elige un destino para reservar tu visita. Los datos se cargan en vivo desde Supabase.</p>
        </div>
        <CentrosGrid
          centroSeleccionado={centroSeleccionado}
          onSeleccionar={setCentroSeleccionado}
          onCargados={setTotalCentros}
        />
      </section>

      <section className="section container">
        <ReservaForm
          centroSeleccionado={centroSeleccionado}
          onReservaCreada={() => setRefrescarSenal((n) => n + 1)}
        />
      </section>

      <section className="section container" id="mis-reservas">
        <div className="section-head">
          <span className="eyebrow">Panel</span>
          <h2>Reservas registradas</h2>
          <p>Consulta, edita el estado o elimina cualquier reserva existente.</p>
        </div>
        <ReservasList refrescarSenal={refrescarSenal} />
      </section>

      <Footer />
    </>
  );
}
