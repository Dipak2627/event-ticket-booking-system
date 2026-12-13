const Event = require('../models/Event');

// 1. Create Event (Admin Only)
const createEvent = async (req, res) => {
    try {
        const {
            eventCode,
            name,
            venue,
            category,
            date,
            ticketPrice,
            seatsAvailable
        } = req.body;

        const event = await Event.create({
            eventCode,
            name,
            venue,
            category,
            date,
            ticketPrice,
            seatsAvailable
        });

        return res.status(201).json({
            message: 'Event created successfully',
            event
        });

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
};


// 2. Get All Upcoming Events
const getEvents = async (req, res) => {
    try {
        const events = await Event.find({
            date: { $gte: new Date() }
        }).sort({ date: 1 });

        return res.status(200).json({
            count: events.length,
            events
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// 3. Search Events
const searchEvents = async (req, res) => {
    try {
        const {
            name,
            venue,
            category,
            startDate,
            endDate,
            minPrice,
            maxPrice
        } = req.query;

        // Only upcoming events
        const filter = {
            date: {
                $gte: new Date()
            }
        };

        // Search by name
        if (name && name.trim()) {
            filter.name = {
                $regex: name.trim(),
                $options: 'i'
            };
        }

        // Search by venue
        if (venue && venue.trim()) {
            filter.venue = {
                $regex: venue.trim(),
                $options: 'i'
            };
        }

        // Search by category
        if (category && category.trim()) {
            filter.category = {
                $regex: category.trim(),
                $options: 'i'
            };
        }

        // Validate start date
        let fromDate = null;

        if (startDate) {
            fromDate = new Date(startDate);

            if (isNaN(fromDate.getTime())) {
                return res.status(400).json({
                    message: 'Invalid start date'
                });
            }

            if (fromDate > filter.date.$gte) {
                filter.date.$gte = fromDate;
            }
        }

        // Validate end date
        let toDate = null;

        if (endDate) {
            toDate = new Date(endDate);

            if (isNaN(toDate.getTime())) {
                return res.status(400).json({
                    message: 'Invalid end date'
                });
            }

            // Include complete end date
            toDate.setUTCHours(23, 59, 59, 999);
        }

        // Validate date range
        if (fromDate && toDate && fromDate > toDate) {
            return res.status(400).json({
                message: 'Start date cannot be after end date'
            });
        }

        if (toDate) {
            filter.date.$lte = toDate;
        }

        // Validate minimum price
        if (minPrice !== undefined && minPrice !== '') {
            const minimumPrice = Number(minPrice);

            if (!Number.isFinite(minimumPrice) || minimumPrice < 0) {
                return res.status(400).json({
                    message: 'Invalid minimum price'
                });
            }

            filter.ticketPrice = {
                ...filter.ticketPrice,
                $gte: minimumPrice
            };
        }

        // Validate maximum price
        if (maxPrice !== undefined && maxPrice !== '') {
            const maximumPrice = Number(maxPrice);

            if (!Number.isFinite(maximumPrice) || maximumPrice < 0) {
                return res.status(400).json({
                    message: 'Invalid maximum price'
                });
            }

            filter.ticketPrice = {
                ...filter.ticketPrice,
                $lte: maximumPrice
            };
        }

        // Validate price range
        if (
            minPrice !== undefined &&
            minPrice !== '' &&
            maxPrice !== undefined &&
            maxPrice !== '' &&
            Number(minPrice) > Number(maxPrice)
        ) {
            return res.status(400).json({
                message: 'Minimum price cannot be greater than maximum price'
            });
        }

        // Search events
        const events = await Event.find(filter).sort({
            date: 1
        });

        return res.status(200).json({
            count: events.length,
            events
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// 4. Update Event (Admin Only)
const updateEvent = async (req, res) => {
    try {
        const event = await Event.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!event) {
            return res.status(404).json({
                message: 'Event not found'
            });
        }

        return res.status(200).json({
            message: 'Event updated successfully',
            event
        });

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
};


// 5. Delete Event (Admin Only)
const deleteEvent = async (req, res) => {
    try {
        const event = await Event.findByIdAndDelete(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: 'Event not found'
            });
        }

        return res.status(200).json({
            message: 'Event deleted successfully'
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// 6. Add Seats (Admin Only)
const addSeats = async (req, res) => {
    try {
        const { seats } = req.body;

        if (!Number.isInteger(seats) || seats <= 0) {
            return res.status(400).json({
                message: 'Seats must be a positive integer'
            });
        }

        const event = await Event.findByIdAndUpdate(
            req.params.id,
            {
                $inc: {
                    seatsAvailable: seats
                }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!event) {
            return res.status(404).json({
                message: 'Event not found'
            });
        }

        return res.status(200).json({
            message: 'Seats added successfully',
            event
        });

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
};


// Export Controllers
module.exports = {
    createEvent,
    getEvents,
    searchEvents,
    updateEvent,
    deleteEvent,
    addSeats
};