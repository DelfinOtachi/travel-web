const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const authMiddleware = require('../middleware/authMiddleware'); // Import auth middleware


//POST / api / bookings— Protected
router.post('/bookings', authMiddleware, async(req, res) => {
    try {
        const booking = new Booking({
            ...req.body,
            userId: req.user.id // Attach the userId from decoded token
        });

        await booking.save();
        console.log('Received booking:', req.body);

        res.status(201).json({ message: 'Booking added successfully', booking });
    } catch (error) {
        console.error('Error adding booking:', error.message);
        res.status(500).json({ message: 'Failed to add booking' });
    }
});


// GET /api/bookings — Fetch bookings for the logged-in user
router.get('/bookings', authMiddleware, async(req, res) => {
    try {
        const bookings = await Booking.find({ userId: req.user.id }); // Use req.user.id to query bookings
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch bookings' });
    }
});
// DELETE /api/bookings/:id — Protected route
router.delete('/bookings/:id', authMiddleware, async(req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Booking.findOneAndDelete({ _id: id, userId: req.userId });

        if (!deleted) {
            return res.status(404).json({ message: 'Booking not found or not authorized' });
        }

        res.json({ message: 'Booking deleted successfully' });
    } catch (error) {
        console.error('Delete error:', error.message);
        res.status(500).json({ message: 'Failed to delete booking' });
    }
});





module.exports = router;