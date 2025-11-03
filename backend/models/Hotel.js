const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema({
    name: { type: String, required: true },
    location: { type: String, required: true },
    price: { type: Number, required: true },
    rating: { type: Number },
    description: { type: String },
    imageUrl: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Hotel', hotelSchema);