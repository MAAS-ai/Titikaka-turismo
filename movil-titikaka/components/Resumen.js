import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Resumen({ reservas }) {
  const totalReservas = reservas.length;

  const personas = reservas.reduce(
    (suma, r) => suma + Number(r.personas || 0), 0
  );

  const ingresos = reservas.reduce(
    (suma, r) => suma + Number(r.total || 0), 0
  );

  const tarjetas = [
    { titulo: 'Total de reservas', valor: totalReservas, color: '#1447F5' },
    { titulo: 'Personas reservadas', valor: personas, color: '#009D90' },
    {
      titulo: 'Ingresos totales',
      valor: `S/ ${ingresos.toFixed(2)}`,
      color: '#442DE5',
    },
  ];

  return (
    <View>
      {tarjetas.map((tarjeta) => (
        <View
          key={tarjeta.titulo}
          style={[styles.tarjeta, { backgroundColor: tarjeta.color }]}
        >
          <Text style={styles.titulo}>{tarjeta.titulo}</Text>
          <Text style={styles.valor}>{tarjeta.valor}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    borderRadius: 14,
    padding: 20,
    marginBottom: 16,
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  valor: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 4,
  },
});