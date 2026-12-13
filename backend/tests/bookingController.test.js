const Booking = require('../src/models/Booking');
const Event = require('../src/models/Event');

const {
    bookTickets,
    getMyBookings,
    cancelBooking
} = require('../src/controllers/bookingController');

jest.mock('../src/models/Booking');
jest.mock('../src/models/Event');

describe('Booking Controller Tests', () => {
    let req;
    let res;

    beforeEach(() => {
        jest.clearAllMocks();

        req = {
            body: {},
            params: { id: 'event123' },
            user: { id: 'user123' }
        };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };
    });

    // 1. Successfully book tickets
    test('should book tickets successfully', async () => {
        req.body.ticketCount = 2;

        Event.findOneAndUpdate.mockResolvedValue({
            _id: 'event123',
            ticketPrice: 500,
            seatsAvailable: 8
        });

        Booking.create.mockResolvedValue({
            _id: 'booking123',
            ticketCount: 2,
            totalAmount: 1000
        });

        await bookTickets(req, res);

        expect(Booking.create).toHaveBeenCalledWith({
            user: 'user123',
            event: 'event123',
            ticketCount: 2,
            totalAmount: 1000
        });

        expect(res.status).toHaveBeenCalledWith(201);
    });

    // 2. Reject invalid ticket count
    test('should reject invalid ticket count', async () => {
        req.body.ticketCount = 0;

        await bookTickets(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(Event.findOneAndUpdate).not.toHaveBeenCalled();
    });

    // 3. Event not found
    test('should return 404 when event does not exist', async () => {
        req.body.ticketCount = 2;

        Event.findOneAndUpdate.mockResolvedValue(null);
        Event.findById.mockResolvedValue(null);

        await bookTickets(req, res);

        expect(res.status).toHaveBeenCalledWith(404);
    });

    // 4. Insufficient seats
    test('should reject booking when seats are insufficient', async () => {
        req.body.ticketCount = 20;

        Event.findOneAndUpdate.mockResolvedValue(null);
        Event.findById.mockResolvedValue({
            date: new Date(Date.now() + 86400000),
            seatsAvailable: 5
        });

        await bookTickets(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
    });

    // 5. Get user's bookings
    test('should return logged-in user bookings', async () => {
        const bookings = [{ _id: 'booking123', ticketCount: 2 }];

        Booking.find.mockReturnValue({
            populate: jest.fn().mockReturnValue({
                sort: jest.fn().mockResolvedValue(bookings)
            })
        });

        await getMyBookings(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            count: 1,
            bookings
        });
    });

    // 6. Booking not found
    test('should return 404 when booking is not found', async () => {
        Booking.findById.mockReturnValue({
            populate: jest.fn().mockResolvedValue(null)
        });

        await cancelBooking(req, res);

        expect(res.status).toHaveBeenCalledWith(404);
    });

    // 7. Unauthorized cancellation
    test('should reject cancellation by another user', async () => {
        Booking.findById.mockReturnValue({
            populate: jest.fn().mockResolvedValue({
                user: { toString: () => 'anotherUser' },
                status: 'confirmed',
                event: {
                    date: new Date(Date.now() + 86400000)
                }
            })
        });

        await cancelBooking(req, res);

        expect(res.status).toHaveBeenCalledWith(403);
    });

    // 8. Booking creation failure
    test('should return 500 if booking creation fails', async () => {
        req.body.ticketCount = 2;

        Event.findOneAndUpdate.mockResolvedValue({
            _id: 'event123',
            ticketPrice: 500
        });

        Booking.create.mockRejectedValue(new Error('Booking failed'));
        Event.findByIdAndUpdate.mockResolvedValue({});

        await bookTickets(req, res);

        expect(Event.findByIdAndUpdate).toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(500);
    });

    // 9. Event query failure
    test('should return 500 if event query fails', async () => {
        req.body.ticketCount = 2;

        Event.findOneAndUpdate.mockRejectedValue(
            new Error('Database error')
        );

        await bookTickets(req, res);

        expect(res.status).toHaveBeenCalledWith(500);
    });

    // 10. Seat restoration failure
    test('should handle seat restoration failure', async () => {
        req.body.ticketCount = 2;

        Event.findOneAndUpdate.mockResolvedValue({
            _id: 'event123',
            ticketPrice: 500
        });

        Booking.create.mockRejectedValue(new Error('Booking failed'));

        Event.findByIdAndUpdate.mockRejectedValue(
            new Error('Restoration failed')
        );

        await bookTickets(req, res);

        expect(res.status).toHaveBeenCalledWith(500);
    });

    // 11. Fetch bookings database error
    test('should return 500 if fetching bookings fails', async () => {
        Booking.find.mockImplementation(() => {
            throw new Error('Database error');
        });

        await getMyBookings(req, res);

        expect(res.status).toHaveBeenCalledWith(500);
    });

    // 12. Already cancelled booking
    test('should reject already cancelled booking', async () => {
        Booking.findById.mockReturnValue({
            populate: jest.fn().mockResolvedValue({
                user: { toString: () => 'user123' },
                status: 'cancelled',
                event: {
                    date: new Date(Date.now() + 86400000)
                }
            })
        });

        await cancelBooking(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
    });

    // 13. Event already started
    test('should reject cancellation after event starts', async () => {
        Booking.findById.mockReturnValue({
            populate: jest.fn().mockResolvedValue({
                user: { toString: () => 'user123' },
                status: 'confirmed',
                event: {
                    date: new Date(Date.now() - 86400000)
                }
            })
        });

        await cancelBooking(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
    });

    // 14. Booking status update failure
    test('should reject cancellation if status update fails', async () => {
        Booking.findById.mockReturnValue({
            populate: jest.fn().mockResolvedValue({
                user: { toString: () => 'user123' },
                status: 'confirmed',
                event: {
                    date: new Date(Date.now() + 86400000)
                }
            })
        });

        Booking.findOneAndUpdate.mockResolvedValue(null);

        await cancelBooking(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
    });

    // 15. Successful cancellation
    test('should cancel booking and restore seats', async () => {
        const booking = {
            _id: 'booking123',
            user: { toString: () => 'user123' },
            status: 'confirmed',
            ticketCount: 2,
            event: {
                _id: 'event123',
                date: new Date(Date.now() + 86400000)
            }
        };

        Booking.findById.mockReturnValue({
            populate: jest.fn().mockResolvedValue(booking)
        });

        Booking.findOneAndUpdate.mockResolvedValue({
            ...booking,
            status: 'cancelled'
        });

        Event.findByIdAndUpdate.mockResolvedValue({});

        await cancelBooking(req, res);

        expect(Event.findByIdAndUpdate).toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(200);
    });

    // 16. Seat restoration fails during cancellation
    test('should revert booking status if seat restoration fails', async () => {
        const booking = {
            _id: 'booking123',
            user: { toString: () => 'user123' },
            status: 'confirmed',
            ticketCount: 2,
            event: {
                _id: 'event123',
                date: new Date(Date.now() + 86400000)
            }
        };

        Booking.findById.mockReturnValue({
            populate: jest.fn().mockResolvedValue(booking)
        });

        Booking.findOneAndUpdate
            .mockResolvedValueOnce({
                ...booking,
                status: 'cancelled'
            })
            .mockResolvedValueOnce({
                ...booking,
                status: 'confirmed'
            });

        Event.findByIdAndUpdate.mockRejectedValue(
            new Error('Restoration failed')
        );

        await cancelBooking(req, res);

        expect(Booking.findOneAndUpdate).toHaveBeenCalledTimes(2);
        expect(res.status).toHaveBeenCalledWith(500);
    });
});