const Booking = require('../models/Booking');
const Event = require('../models/Event');

// 1. Book Tickets
const bookTickets = async (req, res) => {
    let seatsReserved = false;
    let eventId;

    try {
        const { ticketCount } = req.body;

        // Validate ticket count
        if (!Number.isInteger(ticketCount) || ticketCount < 1) {
            return res.status(400).json({
                message: 'Ticket count must be a positive integer'
            });
        }

        eventId = req.params.id;

        // Atomically reserve seats
        const event = await Event.findOneAndUpdate(
            {
                _id: eventId,
                date: { $gt: new Date() },
                seatsAvailable: { $gte: ticketCount }
            },
            {
                $inc: { seatsAvailable: -ticketCount }
            },
            {
                new: true
            }
        );

        if (!event) {
            const existingEvent = await Event.findById(eventId);

            if (!existingEvent) {
                return res.status(404).json({
                    message: 'Event not found'
                });
            }

            if (existingEvent.date <= new Date()) {
                return res.status(400).json({
                    message: 'Cannot book tickets for past events'
                });
            }

            return res.status(400).json({
                message: 'Not enough seats available'
            });
        }

        seatsReserved = true;

        // Calculate total amount
        const totalAmount = event.ticketPrice * ticketCount;

        // Create booking
        const booking = await Booking.create({
            user: req.user.id,
            event: event._id,
            ticketCount,
            totalAmount
        });

        seatsReserved = false;

        return res.status(201).json({
            message: 'Tickets booked successfully',
            booking
        });

    } catch (error) {

        // Restore seats if booking creation fails
        if (seatsReserved) {
            try {
                await Event.findByIdAndUpdate(eventId, {
                    $inc: { seatsAvailable: req.body.ticketCount }
                });
            } catch (restoreError) {
                console.error(
                    'Seat restoration failed:',
                    restoreError.message
                );
            }
        }

        return res.status(500).json({
            message: error.message
        });
    }
};


// 2. Get My Bookings
const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({
            user: req.user.id
        })
            .populate('event')
            .sort({ bookingDate: -1 });

        return res.status(200).json({
            count: bookings.length,
            bookings
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// 3. Cancel Booking
const cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('event');

        // Check booking existence
        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        // Check booking ownership
        if (booking.user.toString() !== req.user.id) {
            return res.status(403).json({
                message: 'You are not authorized to cancel this booking'
            });
        }

        // Check booking status
        if (booking.status === 'cancelled') {
            return res.status(400).json({
                message: 'Booking is already cancelled'
            });
        }

        // Check event start time
        if (booking.event.date <= new Date()) {
            return res.status(400).json({
                message: 'Cannot cancel booking after event has started'
            });
        }

        // Update status only if booking is still confirmed
        const cancelledBooking = await Booking.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id,
                status: 'confirmed'
            },
            {
                $set: { status: 'cancelled' }
            },
            {
                new: true
            }
        );

        if (!cancelledBooking) {
            return res.status(400).json({
                message: 'Booking is already cancelled'
            });
        }

        // Restore available seats
        try {
            await Event.findByIdAndUpdate(
                booking.event._id,
                {
                    $inc: {
                        seatsAvailable: booking.ticketCount
                    }
                }
            );
        } catch (restoreError) {

            // Revert booking status if seat restoration fails
            await Booking.findOneAndUpdate(
                {
                    _id: req.params.id,
                    status: 'cancelled'
                },
                {
                    $set: { status: 'confirmed' }
                }
            );

            throw restoreError;
        }

        return res.status(200).json({
            message: 'Booking cancelled successfully',
            booking: cancelledBooking
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    bookTickets,
    getMyBookings,
    cancelBooking
};