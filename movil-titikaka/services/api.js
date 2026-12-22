export const API_URL = 'http://10.187.23.27:3000/api';

export async function obtenerTours() {
  const respuesta = await fetch(`${API_URL}/tours`);

  if (!respuesta.ok) {
    throw new Error('No se pudieron obtener los tours');
  }

  return respuesta.json();
}

export async function obtenerReservas() {
  const respuesta = await fetch(`${API_URL}/reservas`);

  if (!respuesta.ok) {
    throw new Error('No se pudieron obtener las reservas');
  }

  return respuesta.json();
}

export async function crearReserva(reserva) {
  const respuesta = await fetch(`${API_URL}/reservas`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(reserva),
  });

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.error || 'No se pudo registrar la reserva');
  }

  return datos;
}