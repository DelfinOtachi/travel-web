const express = require('express');
const router = express.Router();
const Package = require('../models/Package');

router.post('/packages', async(req, res) => {
    try {
        const newPackage = new Package(req.body);
        await newPackage.save();
        res.status(201).json({ message: 'Package added successfully', newPackage });
    } catch (err) {
        //gfconsole.error('Error:', err.message);
        res.status(500).json({ message: 'Failed to add package', error: err.message });
    }
});

router.get('/packages', async(req, res) => {
    try {
        const allPackages = await Package.find();
        res.json(allPackages);
    } catch (err) {
        res.status(500).json({ message: 'Failed to fetch packages' });
    }
});

module.exports = router;