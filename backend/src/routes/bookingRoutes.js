const express = require('express');
const router = express.Router();

const {
    bookTickets,
    getMyBookings,
    cancelBooking
} = require('../controllers/bookingController');

const authMiddleware = require('../middleware/authMiddleware');

// Book Tickets
router.post('/events/:id/book', authMiddleware, bookTickets);

// Get My Bookings
router.get('/bookings/me', authMiddleware, getMyBookings);

// Cancel Booking
router.post('/bookings/:id/cancel', authMiddleware, cancelBooking);

module.exports = router;