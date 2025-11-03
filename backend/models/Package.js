const mongoose = require('mongoose'); // ✅ Required import

const packageSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    duration: { type: String },
    includes: [String],
    imageUrl: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Package', packageSchema);