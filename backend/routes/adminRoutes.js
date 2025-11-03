const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Hotel = require('../models/Hotel');
const Booking = require('../models/Booking');
const authMiddleware = require('../middleware/authMiddleware');
const adminAuth = require('../middleware/adminAuth'); // Custom middleware



// Dashboard Stats
router.get('/dashboard', authMiddleware, adminAuth, async(req, res) => {
    try {
        const users = await User.countDocuments();
        const hotels = await Hotel.countDocuments();
        const bookings = await Booking.countDocuments();
        res.json({ users, hotels, bookings });
    } catch (error) {
        res.status(500).json({ message: 'Failed to load dashboard stats' });
    }
});

// Get All Users
router.get('/users', authMiddleware, adminAuth, async(req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch users' });
    }
});

// Get All Hotels
router.get('/hotels', authMiddleware, adminAuth, async(req, res) => {
    try {
        const hotels = await Hotel.find();
        res.json(hotels);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch hotels' });
    }
});

// Get All Bookings
router.get('/bookings', authMiddleware, adminAuth, async(req, res) => {
    try {
        const bookings = await Booking.find().populate('user hotel');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch bookings' });
    }
});

module.exports = router;