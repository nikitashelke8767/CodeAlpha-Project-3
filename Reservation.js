const mongoose = require('mongoose');
const reservationSchema = new mongoose.Schema({
  name: String,
  time: Date,
  guests: Number,
  table: { type: mongoose.Schema.Types.ObjectId, ref: 'Table' }
});
module.exports = mongoose.model('Reservation', reservationSchema);
