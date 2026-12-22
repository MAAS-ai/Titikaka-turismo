require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db');
const tours = require('./routes/tours');
const reservas = require('./routes/reservas');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/tours', tours);
app.use('/api/reservas', reservas);

app.get('/', (req, res) => {
  res.json({ mensaje: 'API de Titikaka Tours funcionando' });
});

async function iniciar() {
  try {
    await db.query('SELECT 1');
    console.log('Conectado a MySQL');

    app.listen(PORT, () => {
      console.log(`Servidor en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar:', error.message);
  }
}

iniciar();