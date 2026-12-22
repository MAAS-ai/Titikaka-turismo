import { useEffect, useState } from 'react';
import FormularioReserva from './components/FormularioReserva';
import ListaReservas from './components/ListaReservas';
import Resumen from './components/Resumen';

const API = 'http://localhost:3000/api';

export default function App() {
  const [tours, setTours] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [mensaje, setMensaje] = useState('');
  const [tipoMensaje, setTipoMensaje] = useState('info');

  function mostrarMensaje(texto, tipo = 'info') {
    setMensaje(texto);
    setTipoMensaje(tipo);
  }

  async function cargarDatos() {
    try {
      const [resTours, resReservas] = await Promise.all([
        fetch(`${API}/tours`),
        fetch(`${API}/reservas`),
      ]);

      if (!resTours.ok || !resReservas.ok) {
        throw new Error('No se pudieron cargar los datos');
      }

      setTours(await resTours.json());
      setReservas(await resReservas.json());
    } catch (error) {
      mostrarMensaje(
        `Error de conexión: ${error.message}`, 'error'
      );
    }
  }

  useEffect(() => {
    let activo = true;

    async function iniciar() {
      try {
        const [resTours, resReservas] = await Promise.all([
          fetch(`${API}/tours`),
          fetch(`${API}/reservas`),
        ]);

        if (!resTours.ok || !resReservas.ok) {
          throw new Error('No se pudieron cargar los datos');
        }

        const datosTours = await resTours.json();
        const datosReservas = await resReservas.json();

        if (activo) {
          setTours(datosTours);
          setReservas(datosReservas);
        }
      } catch (error) {
        if (activo) {
          setMensaje(`Error de conexión: ${error.message}`);
          setTipoMensaje('error');
        }
      }
    }

    iniciar();

    return () => {
      activo = false;
    };
  }, []);

  async function guardarReserva(datos) {
    try {
      const respuesta = await fetch(`${API}/reservas`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(datos),
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(resultado.error || 'Error al registrar');
      }

      mostrarMensaje('Reserva registrada correctamente.', 'exito');
      await cargarDatos();
      return true;
    } catch (error) {
      mostrarMensaje(error.message, 'error');
      return false;
    }
  }

  async function eliminarReserva(id) {
    if (!window.confirm('¿Deseas eliminar esta reserva?')) {
      return;
    }

    try {
      const respuesta = await fetch(`${API}/reservas/${id}`, {
        method: 'DELETE',
      });

      if (!respuesta.ok) {
        throw new Error('No se pudo eliminar la reserva');
      }

      mostrarMensaje('Reserva eliminada correctamente.', 'exito');
      await cargarDatos();
    } catch (error) {
      mostrarMensaje(error.message, 'error');
    }
  }

  return (
    <div className="min-h-screen bg-[#E6EBF0] text-[#26364A]">

      {/* ENCABEZADO */}
      <header className="border-b-4 border-[#8FAF9F] bg-[#B7C9DB]">
        <div className="mx-auto flex max-w-6xl items-center gap-4
          px-5 py-7 md:px-8">

          <div>
            <h1 className="text-3xl font-extrabold tracking-tight
              md:text-4xl">
              Titicaca Tours
            </h1>

            <p className="mt-1 text-sm text-[#3F5268]">
              Sistema de reservas turísticas en Puno
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-8">

        {/* RESUMEN */}
        <section className="rounded-2xl border border-[#BCCBC3]
          bg-[#D5E2DB] p-4 md:p-6">

          <h2 className="mb-4 text-xl font-bold">
            Panel general
          </h2>

          <Resumen reservas={reservas} />
        </section>

        {/* MENSAJES */}
        {mensaje && (
          <p
            role="status"
            className={`rounded-xl border p-4 text-sm font-medium ${
              tipoMensaje === 'error'
                ? 'border-[#D5A9A5] bg-[#F1DAD7] text-[#7A2E2A]'
                : tipoMensaje === 'exito'
                  ? 'border-[#9FC0AE] bg-[#D8EBE0] text-[#24533C]'
                  : 'border-[#A9BED4] bg-[#DCE7F2] text-[#26364A]'
            }`}
          >
            {mensaje}
          </p>
        )}

        {/* FORMULARIO Y LISTA */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          <section className="rounded-2xl border border-[#C9D3DE]
            border-t-4 border-t-[#7F9BB8] bg-[#F7F9FB] p-5">

            <h2 className="mb-4 text-xl font-bold">
              Nueva reserva
            </h2>

            <FormularioReserva
              tours={tours}
              onGuardar={guardarReserva}
            />
          </section>

          <section className="min-w-0 rounded-2xl border
            border-[#C9D3DE] border-t-4 border-t-[#BBA47E]
            bg-[#F7F9FB] p-5 lg:col-span-2">

            <h2 className="mb-4 text-xl font-bold">
              Reservas registradas
            </h2>

            <ListaReservas
              reservas={reservas}
              onEliminar={eliminarReserva}
            />
          </section>
        </div>

        <footer className="border-t border-[#C9D3DE] py-5
          text-center text-xs text-[#52657B]">
          Titicaca Tours · Gestión de reservas
        </footer>

      </main>
    </div>
  );
}