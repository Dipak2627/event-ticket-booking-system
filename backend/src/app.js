const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const eventRoutes = require('./routes/eventRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();

// CORS Configuration
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Health Check API
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Event Ticket Booking API is running'
    });
});

// Authentication Routes
app.use('/api/auth', authRoutes);

// Event Routes
app.use('/api/events', eventRoutes);

// Booking Routes
app.use('/api', bookingRoutes);

module.exports = app;