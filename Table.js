const mongoose = require('mongoose');
const tableSchema = new mongoose.Schema({
  number: Number,
  capacity: Number,
  isReserved: Boolean
});
module.exports = mongoose.model('Table', tableSchema);
