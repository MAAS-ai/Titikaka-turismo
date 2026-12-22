const express = require('express');
const db = require('../db');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [tours] = await db.query(
      'SELECT * FROM tours ORDER BY id'
    );

    res.json(tours);
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al consultar los tours'
    });
  }
});

module.exports = router;