const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');

router.post('/', async (req, res) => {
  const { tableNumber, items } = req.body;
  let total = 0;

  for (let i of items) {
    const item = await MenuItem.findById(i.menuItem);
    total += item.price * i.quantity;
  }

  const order = new Order({ tableNumber, items, totalPrice: total });
  await order.save();
  res.json(order);
});
module.exports = router;
