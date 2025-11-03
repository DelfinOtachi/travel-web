const express = require('express');
const router = express.Router();
const Flight = require('../models/Hotel');

/// Hotel Route
app.post('/api/hotels', async(req, res) => {
    try {
        const hotel = new Hotel(req.body);
        await hotel.save();
        res.status(201).json({ message: 'Hotel added successfully', hotel });
    } catch (error) {
        console.error('Error adding hotel:', error.message);
        res.status(500).json({ message: 'Failed to add hotel' });
    }
});

app.get('/api/hotels', async(req, res) => {
    try {
        const hotels = await Hotel.find();
        res.json(hotels);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch hotels' });
    }
});;

module.exports = router;