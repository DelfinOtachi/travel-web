const mongoose = require('mongoose');

const dealSchema = new mongoose.Schema({
    title: { type: String, required: true },
    details: { type: String },
    discount: { type: Number },
    validUntil: { type: Date },
    imageUrl: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Deal', dealSchema);