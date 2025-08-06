const express = require('express');
const router = express.Router();
const Reservation = require('../models/Reservation');
const Table = require('../models/Table');

router.post('/', async (req, res) => {
  const { name, guests, time, tableId } = req.body;
  const table = await Table.findById(tableId);

  if (!table || table.isReserved) {
    return res.status(400).json({ error: 'Table not available' });
  }

  const reservation = new Reservation({ name, guests, time, table: tableId });
  table.isReserved = true;

  await table.save();
  await reservation.save();
  res.json(reservation);
});

module.exports = router;
