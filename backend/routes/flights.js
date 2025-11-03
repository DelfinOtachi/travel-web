const express = require('express');
const router = express.Router();
const Flight = require('../models/Flight');

// POST a flight
router.post('/', async(req, res) => {
    try {
        const flight = new Flight(req.body);
        await flight.save();
        res.status(201).json({ message: 'Flight added successfully', flight });
    } catch (err) {
        console.error('Error adding flight:', err.message);
        res.status(500).json({ message: 'Failed to add flight' });
    }
});

// GET all flights
router.get('/', async(req, res) => {
    try {
        const flights = await Flight.find();
        res.json(flights);
    } catch (err) {
        res.status(500).json({ message: 'Failed to fetch flights' });
    }
});

module.exports = router;