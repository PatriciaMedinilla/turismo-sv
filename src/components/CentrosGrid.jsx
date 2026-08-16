import { useEffect, useState, useCallback } from 'react';
import { obtenerCentrosTuristicos } from '../api/centros';
import CentroCard from './CentroCard';
import LoadingState from './LoadingState';
import ErrorState from './ErrorState';

export default function CentrosGrid({ centroSeleccionado, onSeleccionar, onCargados }) {
  const [centros, setCentros] = useState([]);
  const [estado, setEstado] = useState('cargando'); // cargando | exito | error
  const [error, setError] = useState('');

  const cargar = useCallback(async () => {
    setEstado('cargando');
    setError('');
    try {
      const datos = await obtenerCentrosTuristicos();
      setCentros(datos);
      setEstado('exito');
      onCargados?.(datos.length);
    } catch (err) {
      setError(err.message || 'Error desconocido al conectar con Supabase.');
      setEstado('error');
    }
  }, [onCargados]);

  useEffect(() => { cargar(); }, [cargar]);

  // --- Renderizado condicional según el estado de la petición ---
  if (estado === 'cargando') {
    return <LoadingState mensaje="Cargando centros turísticos desde Supabase…" />;
  }

  if (estado === 'error') {
    return <ErrorState mensaje={error} onReintentar={cargar} />;
  }

  if (centros.length === 0) {
    return (
      <div className="state-box">
        <p>Todavía no hay centros turísticos registrados en la base de datos.</p>
      </div>
    );
  }

  return (
    <div className="centros-grid">
      {centros.map((centro) => (
        <CentroCard
          key={centro.id}
          centro={centro}
          seleccionado={centroSeleccionado?.id === centro.id}
          onSeleccionar={onSeleccionar}
        />
      ))}
    </div>
  );
}
