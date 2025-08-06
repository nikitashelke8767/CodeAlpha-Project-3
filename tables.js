const express = require('express');
const router = express.Router();
const Table = require('../models/Table');

router.get('/', async (req, res) => {
  const tables = await Table.find();
  res.json(tables);
});

module.exports = router;
