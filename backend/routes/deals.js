const express = require('express');
const router = express.Router();
const Deal = require('../models/Deal'); // <- Make sure this is 'Deal' not 'Flight'

// POST /api/deals
router.post('/', async (req, res) => {
  try {
    const deal = new Deal(req.body);
    await deal.save();
    res.status(201).json({ message: 'Deal added successfully', deal });
  } catch (error) {
    console.error('Error adding deal:', error.message);
    res.status(500).json({ message: 'Failed to add deal' });
  }
});

// GET /api/deals
router.get('/', async (req, res) => {
  try {
    const deals = await Deal.find();
    res.json(deals);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch deals' });
  }
});

module.exports = router;
