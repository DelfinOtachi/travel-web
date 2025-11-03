const express = require("express");
const router = express.Router();
const Destination = require("../models/Destination");

// POST - Add new destination
router.post("/", async(req, res) => {
    try {
        console.log("Received data:", req.body); // ✅ Log incoming request body
        const { name, country, image, description } = req.body;

        // Optional: Validate fields
        if (!name || !country || !image || !description) {
            return res.status(400).json({ error: "All fields are required." });
        }

        const destination = new Destination({
            name,
            country,
            image,
            description,
        });

        await destination.save();
        res.status(201).json(destination);
    } catch (error) {
        console.error("Error adding destination:", error.message);
        res.status(500).json({ error: "Server error. Please try again later." });
    }
});

// GET - All destinations
router.get("/", async(req, res) => {
    try {
        const destinations = await Destination.find();
        res.json(destinations);
    } catch (error) {
        console.error("Error fetching destinations:", error.message);
        res.status(500).json({ error: "Server error. Please try again later." });
    }
});

module.exports = router;