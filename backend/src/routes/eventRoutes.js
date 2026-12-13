const express = require('express');
const router = express.Router();

const {
    createEvent,
    getEvents,
    searchEvents,
    updateEvent,
    deleteEvent,
    addSeats
} = require('../controllers/eventController');

const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// Public Routes
router.get('/', getEvents);
router.get('/search', searchEvents);

// Admin Protected Routes
router.post('/', authMiddleware, adminMiddleware, createEvent);
router.put('/:id', authMiddleware, adminMiddleware, updateEvent);
router.delete('/:id', authMiddleware, adminMiddleware, deleteEvent);
router.post('/:id/add-seats', authMiddleware, adminMiddleware, addSeats);

module.exports = router;