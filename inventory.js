const express = require('express');
const router = express.Router();
const Inventory = require('../models/Inventory');

router.get('/', async (req, res) => {
  const inv = await Inventory.find();
  res.json(inv);
});

module.exports = router;

