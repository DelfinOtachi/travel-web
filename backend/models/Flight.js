const mongoose = require('mongoose');

const flightSchema = new mongoose.Schema({
  airline: String,
  from: String,
  to: String,
  price: Number,
  flightType: String
});

module.exports = mongoose.model('Flight', flightSchema);
