import { useState } from 'react';

export default function FormularioReserva({ tours, onGuardar }) {
  const [cliente, setCliente] = useState('');
  const [tourId, setTourId] = useState('');
  const [personas, setPersonas] = useState(1);

  const tour = tours.find(
    (t) => String(t.id) === String(tourId)
  );

  const subtotal = tour
    ? Number(tour.precio) * Number(personas)
    : 0;

  const descuento = Number(personas) >= 5 ? subtotal * 0.1 : 0;
  const total = subtotal - descuento;

  async function enviar(e) {
    e.preventDefault();

    const correcto = await onGuardar({
      cliente: cliente.trim(),
      tour_id: Number(tourId),
      personas: Number(personas),
    });

    if (correcto) {
      setCliente('');
      setTourId('');
      setPersonas(1);
    }
  }

  return (
    <form
      onSubmit={enviar}
      className="rounded-2xl bg-white p-6 shadow-md space-y-4"
    >
      <h2 className="text-xl font-bold text-slate-800">
        Nueva reserva
      </h2>

      <div>
        <label className="block mb-1 font-medium">
          Nombre del cliente
        </label>
        <input
          type="text"
          value={cliente}
          onChange={(e) => setCliente(e.target.value)}
          required
          placeholder="Ingrese el nombre"
          className="w-full rounded-lg border border-gray-300 p-3"
        />
      </div>

      <div>
        <label className="block mb-1 font-medium">
          Seleccionar tour
        </label>
        <select
          value={tourId}
          onChange={(e) => setTourId(e.target.value)}
          required
          className="w-full rounded-lg border border-gray-300 p-3"
        >
          <option value="">Seleccione un tour</option>
          {tours.map((t) => (
            <option key={t.id} value={t.id}>
              {t.nombre} - S/ {Number(t.precio).toFixed(2)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block mb-1 font-medium">
          Cantidad de personas
        </label>
        <input
          type="number"
          min="1"
          max="20"
          value={personas}
          onChange={(e) => setPersonas(e.target.value)}
          required
          className="w-full rounded-lg border border-gray-300 p-3"
        />
      </div>

      <div className="rounded-lg bg-blue-50 p-4">
        <p>Subtotal: S/ {subtotal.toFixed(2)}</p>
        <p>Descuento: S/ {descuento.toFixed(2)}</p>
        <p className="text-xl font-bold text-blue-800">
          Total: S/ {total.toFixed(2)}
        </p>
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-700 p-3 text-white font-semibold hover:bg-blue-800"
      >
        Registrar reserva
      </button>
    </form>
  );
}