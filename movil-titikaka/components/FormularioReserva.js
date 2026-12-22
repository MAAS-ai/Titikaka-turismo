import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert,
} from 'react-native';
import { crearReserva } from '../services/api';

export default function FormularioReserva({ tours, alGuardar }) {
  const [cliente, setCliente] = useState('');
  const [tourId, setTourId] = useState(null);
  const [personas, setPersonas] = useState('1');
  const [guardando, setGuardando] = useState(false);

  const tour = tours.find((t) => t.id === tourId);
  const cantidad = Number(personas);
  const valida = Number.isInteger(cantidad)
    && cantidad >= 1 && cantidad <= 20;

  const subtotal = tour && valida
    ? Number(tour.precio) * cantidad : 0;
  const descuento = cantidad >= 5 ? subtotal * 0.1 : 0;
  const total = subtotal - descuento;

  async function registrar() {
    if (!cliente.trim() || !tour || !valida) {
      Alert.alert('Datos incompletos',
        'Ingresa el cliente, selecciona un tour y coloca de 1 a 20 personas.');
      return;
    }

    setGuardando(true);
    try {
      await crearReserva({
        cliente: cliente.trim(),
        tour_id: tourId,
        personas: cantidad,
      });
      setCliente('');
      setTourId(null);
      setPersonas('1');
      Alert.alert('Reserva registrada', 'La reserva se guardó correctamente.');
      await alGuardar();
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setGuardando(false);
    }
  }

  return (
    <View style={styles.tarjeta}>
      <Text style={styles.titulo}>Nueva reserva</Text>

      <Text style={styles.label}>Nombre del cliente</Text>
      <TextInput
        style={styles.input}
        placeholder="Ingrese el nombre"
        value={cliente}
        onChangeText={setCliente}
      />

      <Text style={styles.label}>Seleccionar tour</Text>
      {tours.length === 0 && <Text>No hay tours disponibles.</Text>}
      {tours.map((t) => (
        <TouchableOpacity
          key={t.id}
          style={[styles.opcion, tourId === t.id && styles.activa]}
          onPress={() => setTourId(t.id)}
        >
          <Text style={{ color: tourId === t.id ? '#FFFFFF' : '#17398E' }}>
            {t.nombre} — S/ {Number(t.precio).toFixed(2)}
          </Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.label}>Cantidad de personas</Text>
      <TextInput
        style={styles.input}
        keyboardType="number-pad"
        value={personas}
        onChangeText={setPersonas}
      />

      <View style={styles.calculo}>
        <Text>Subtotal: S/ {subtotal.toFixed(2)}</Text>
        <Text>Descuento: S/ {descuento.toFixed(2)}</Text>
        <Text style={styles.total}>Total: S/ {total.toFixed(2)}</Text>
      </View>

      <TouchableOpacity
        style={[styles.boton, guardando && { opacity: 0.6 }]}
        onPress={registrar}
        disabled={guardando}
      >
        <Text style={styles.botonTexto}>
          {guardando ? 'Guardando...' : 'Registrar reserva'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
  },
  titulo: { fontSize: 21, fontWeight: 'bold', color: '#172033' },
  label: { fontSize: 15, fontWeight: '600', marginTop: 14, marginBottom: 6 },
  input: {
    borderWidth: 1, borderColor: '#CBD5E1',
    borderRadius: 8, padding: 12, fontSize: 16,
  },
  opcion: {
    backgroundColor: '#E8EFF8', padding: 12,
    borderRadius: 8, marginBottom: 6,
  },
  activa: { backgroundColor: '#009D90' },
  calculo: {
    backgroundColor: '#E8F1FA', padding: 16,
    borderRadius: 8, marginTop: 12,
  },
  total: { fontSize: 19, fontWeight: 'bold', color: '#17398E' },
  boton: {
    backgroundColor: '#1447F5', borderRadius: 10,
    padding: 14, marginTop: 14,
  },
  botonTexto: { color: '#FFFFFF', fontWeight: 'bold', textAlign: 'center' },
});