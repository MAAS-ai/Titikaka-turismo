import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, ScrollView, StatusBar, StyleSheet,
  RefreshControl, Alert, ActivityIndicator,
} from 'react-native';

import { obtenerTours, obtenerReservas } from './services/api';
import Resumen from './components/Resumen';
import FormularioReserva from './components/FormularioReserva';
import ListaReservas from './components/ListaReservas';

export default function App() {
  const [tours, setTours] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [actualizando, setActualizando] = useState(false);
  const [error, setError] = useState('');

  const cargarDatos = useCallback(async () => {
    try {
      const [listaTours, listaReservas] = await Promise.all([
        obtenerTours(),
        obtenerReservas(),
      ]);

      setTours(listaTours);
      setReservas(listaReservas);
      setError('');
    } catch (e) {
      setError(e.message);
    } finally {
      setCargando(false);
      setActualizando(false);
    }
  }, []);

  useEffect(() => {
    cargarDatos();

    // Consultar cambios hechos desde la web cada 10 segundos.
    const intervalo = setInterval(cargarDatos, 10000);
    return () => clearInterval(intervalo);
  }, [cargarDatos]);

  function actualizar() {
    setActualizando(true);
    cargarDatos();
  }

  return (
    <View style={styles.pantalla}>
      <StatusBar barStyle="dark-content" backgroundColor="#B7C9DB" />

      <View style={styles.encabezado}>
        <View style={styles.encabezadoTextos}>
          <Text style={styles.titulo}>Titicaca Tours</Text>
          <Text style={styles.subtitulo}>
            Sistema de reservas turísticas
          </Text>
        </View>
      </View>

      {cargando ? (
        <ActivityIndicator
          size="large"
          color="#7F9BB8"
          style={styles.cargando}
        />
      ) : (
        <ScrollView
          contentContainerStyle={styles.contenido}
          keyboardShouldPersistTaps="handled"
          refreshControl={
            <RefreshControl
              refreshing={actualizando}
              onRefresh={actualizar}
              colors={['#26364A']}
              tintColor="#26364A"
            />
          }
        >
          {error !== '' && (
            <Text style={styles.error}>Error de conexión: {error}</Text>
          )}

          {!error && <Resumen reservas={reservas} />}

          <FormularioReserva tours={tours} alGuardar={cargarDatos} />

          <ListaReservas reservas={reservas} tours={tours} />
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: '#E6EBF0' },
  encabezado: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#B7C9DB',
    borderBottomWidth: 4,
    borderBottomColor: '#8FAF9F',
    paddingHorizontal: 18,
    paddingBottom: 20,
    paddingTop: (StatusBar.currentHeight || 44) + 16,
  },
  encabezadoTextos: { flex: 1 },
  titulo: { color: '#26364A', fontSize: 27, fontWeight: 'bold' },
  subtitulo: { color: '#3F5268', fontSize: 14, marginTop: 2 },
  cargando: { marginTop: 30 },
  contenido: { padding: 14, paddingBottom: 32 },
  error: {
    color: '#7A2E2A',
    backgroundColor: '#F1DAD7',
    borderWidth: 1,
    borderColor: '#D5A9A5',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
});