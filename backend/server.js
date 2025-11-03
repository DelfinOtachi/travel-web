require("dotenv").config(); // Load env variables at the top

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");



const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;


app.use(cors());
app.use(express.json());

// Connect to MongoDB using .env
mongoose.set('debug', true); // Enable query logging

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));

// Routes
const destinationRoutes = require("./routes/destinations");
app.use("/api/destinations", destinationRoutes);

const flightRoutes = require("./routes/flights");
app.use("/api/flights", flightRoutes);

const packageRoutes = require("./routes/packages");
app.use("/api/package", packageRoutes);

//const bookingRoutes = require("./routes/bookings");
//app.use("/api/booking", bookingRoutes);

const bookingRoutes = require('./routes/bookings');
app.use('/api', bookingRoutes); // Mounts /bookings and other routes

const dealRoutes = require('./routes/deals');
app.use('/api/deals', dealRoutes); // ✅ Use '/api/deals'


const authRoutes = require('./routes/auth');
app.use('/api', authRoutes); // ✅ This will match /api/register

const adminRoutes = require('./routes/adminRoutes');
app.use('/api/admin', adminRoutes);

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));