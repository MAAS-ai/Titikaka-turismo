const express = require('express');
const db = require('../db');

const router = express.Router();

router.get('/', async (req, res) => {
    try {
    const [reservas] = await db.query(`
        SELECT r.*, t.nombre AS tour
        FROM reservas r
        INNER JOIN tours t ON r.tour_id = t.id
        ORDER BY r.id DESC
    `);

    res.json(reservas);
    } catch (error) {
    res.status(500).json({
        mensaje: 'Error al listar las reservas'
    });
    }
});

router.post('/', async (req, res) => {
    try {
    const { cliente, tour_id, personas } = req.body;

    const cantidad = Number(personas);
    const idTour = Number(tour_id);

    if (typeof cliente !== 'string' || !cliente.trim()
        || cliente.trim().length > 80) {
        return res.status(400).json({
        mensaje: 'Ingresa un nombre válido'
        });
    }

    if (!Number.isInteger(cantidad)
        || cantidad < 1 || cantidad > 20) {
        return res.status(400).json({
        mensaje: 'Las personas deben ser de 1 a 20'
        });
    }

    if (!Number.isInteger(idTour) || idTour < 1) {
        return res.status(400).json({
        mensaje: 'ID de tour inválido'
        });
    }

    const [tours] = await db.query(
      'SELECT * FROM tours WHERE id = ?',
    [idTour]
    );

    if (tours.length === 0) {
        return res.status(400).json({
        mensaje: 'El tour no existe'
        });
    }

    const precio = Number(tours[0].precio);
    const subtotal = precio * cantidad;

    const descuento = cantidad >= 5
      ? subtotal * 0.10
        : 0;

    const total = Number(
        (subtotal - descuento).toFixed(2)
    );

    const [resultado] = await db.query(`
        INSERT INTO reservas
        (cliente, tour_id, personas, total)
        VALUES (?, ?, ?, ?)
    `, [cliente.trim(), idTour, cantidad, total]);

    res.status(201).json({
        mensaje: 'Reserva registrada correctamente',
        id: resultado.insertId,
        cliente: cliente.trim(),
        tour: tours[0].nombre,
        personas: cantidad,
        subtotal,
        descuento,
        total
    });

    } catch (error) {
    res.status(500).json({
        mensaje: 'Error al registrar la reserva'
    });
    }
});

router.delete('/:id', async (req, res) => {
    try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
        mensaje: 'ID inválido'
        });
    }

    const [resultado] = await db.query(
        'DELETE FROM reservas WHERE id = ?',
        [id]
    );

    if (resultado.affectedRows === 0) {
        return res.status(404).json({
        mensaje: 'Reserva no encontrada'
        });
    }

    res.json({
        mensaje: 'Reserva eliminada correctamente'
    });

    } catch (error) {
    res.status(500).json({
        mensaje: 'Error al eliminar la reserva'
    });
    }
});

module.exports = router;