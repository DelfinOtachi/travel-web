const mongoose = require("mongoose");

const DestinationSchema = new mongoose.Schema({
    name: String,
    country: String,
    image: String,
    description: String,
});

module.exports = mongoose.model("Destination", DestinationSchema);