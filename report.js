const express = require('express');
const Order = require('../models/Order');
const router = express.Router();

router.get('/daily-sales', async (req, res) => {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const orders = await Order.find({ createdAt: { $gte: today } });
  const total = orders.reduce((sum, o) => sum + o.totalPrice, 0);
  res.json({ totalSales: total });
});

module.exports = router;
