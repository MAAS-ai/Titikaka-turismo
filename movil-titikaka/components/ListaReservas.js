import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ListaReservas({ reservas, tours }) {
  return (
    <View style={styles.tarjeta}>
      <Text style={styles.titulo}>Historial de reservas</Text>

      {reservas.length === 0 && (
        <Text>No hay reservas registradas.</Text>
      )}

      {reservas.map((r) => {
        const tour = tours.find(
          (t) => Number(t.id) === Number(r.tour_id)
        );

        return (
          <View key={r.id} style={styles.reserva}>
            <Text style={styles.nombre}>Reserva #{r.id}</Text>
            <Text>Cliente: {r.cliente}</Text>
            <Text>Tour: {r.tour || r.nombre_tour || tour?.nombre || '—'}</Text>
            <Text>Personas: {r.personas}</Text>
            <Text style={styles.total}>
              Total: S/ {Number(r.total || 0).toFixed(2)}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    elevation: 2,
  },
  titulo: {
    fontSize: 21, fontWeight: 'bold',
    color: '#172033', marginBottom: 12,
  },
  reserva: {
    backgroundColor: '#F1F5F9',
    padding: 14, borderRadius: 10, marginBottom: 10,
  },
  nombre: { fontSize: 17, fontWeight: 'bold', color: '#17398E' },
  total: { fontWeight: 'bold', color: '#009D90', marginTop: 4 },
});