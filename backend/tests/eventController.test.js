const Event = require('../src/models/Event');

const {
    createEvent,
    getEvents,
    searchEvents,
    updateEvent,
    deleteEvent,
    addSeats
} = require('../src/controllers/eventController');

jest.mock('../src/models/Event');

describe('Event Controller Tests', () => {
    let req;
    let res;

    beforeEach(() => {
        jest.clearAllMocks();

        req = {
            body: {},
            params: {},
            query: {}
        };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };
    });

    // 1. Create event successfully
    test('should create an event successfully', async () => {
        req.body = {
            eventCode: 'EVT001',
            name: 'React Conference',
            venue: 'Raipur',
            category: 'Technology',
            date: new Date(Date.now() + 86400000),
            ticketPrice: 500,
            seatsAvailable: 100
        };

        Event.create.mockResolvedValue({ _id: '123' });

        await createEvent(req, res);

        expect(Event.create).toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(201);
    });

    // 2. Create event failure
    test('should return 400 if event creation fails', async () => {
        Event.create.mockRejectedValue(new Error('Creation failed'));

        await createEvent(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
    });

    // 3. Get upcoming events
    test('should return upcoming events', async () => {
        const events = [{ name: 'React Conference' }];

        Event.find.mockReturnValue({
            sort: jest.fn().mockResolvedValue(events)
        });

        await getEvents(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            count: 1,
            events
        });
    });

    // 4. Get events failure
    test('should return 500 if fetching events fails', async () => {
        Event.find.mockImplementation(() => {
            throw new Error('Database error');
        });

        await getEvents(req, res);

        expect(res.status).toHaveBeenCalledWith(500);
    });

    // 5. Search events by name
    test('should search events by name', async () => {
        req.query.name = 'React';

        Event.find.mockReturnValue({
            sort: jest.fn().mockResolvedValue([])
        });

        await searchEvents(req, res);

        expect(Event.find).toHaveBeenCalledWith(
            expect.objectContaining({
                name: { $regex: 'React', $options: 'i' }
            })
        );

        expect(res.status).toHaveBeenCalledWith(200);
    });

    // 6. Search events by multiple filters
    test('should search events using multiple filters', async () => {
        req.query = {
            name: 'React',
            venue: 'Raipur',
            category: 'Technology',
            startDate: '2027-01-01',
            endDate: '2027-12-31',
            minPrice: '100',
            maxPrice: '1000'
        };

        Event.find.mockReturnValue({
            sort: jest.fn().mockResolvedValue([])
        });

        await searchEvents(req, res);

        expect(Event.find).toHaveBeenCalledWith(
            expect.objectContaining({
                name: expect.any(Object),
                venue: expect.any(Object),
                category: expect.any(Object),
                date: expect.any(Object),
                ticketPrice: expect.any(Object)
            })
        );

        expect(res.status).toHaveBeenCalledWith(200);
    });

    // 7. Search failure
    test('should return 500 if event search fails', async () => {
        Event.find.mockImplementation(() => {
            throw new Error('Search failed');
        });

        await searchEvents(req, res);

        expect(res.status).toHaveBeenCalledWith(500);
    });

    // 8. Update event successfully
    test('should update an event successfully', async () => {
        req.params.id = '123';
        req.body.name = 'Updated Conference';

        Event.findByIdAndUpdate.mockResolvedValue({
            _id: '123',
            name: 'Updated Conference'
        });

        await updateEvent(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
    });

    // 9. Update event not found
    test('should return 404 if event does not exist', async () => {
        req.params.id = '123';

        Event.findByIdAndUpdate.mockResolvedValue(null);

        await updateEvent(req, res);

        expect(res.status).toHaveBeenCalledWith(404);
    });

    // 10. Update event failure
    test('should return 400 if update fails', async () => {
        req.params.id = '123';

        Event.findByIdAndUpdate.mockRejectedValue(
            new Error('Update failed')
        );

        await updateEvent(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
    });

    // 11. Delete event successfully
    test('should delete an event successfully', async () => {
        req.params.id = '123';

        Event.findByIdAndDelete.mockResolvedValue({
            _id: '123'
        });

        await deleteEvent(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
    });

    // 12. Delete event not found
    test('should return 404 if event to delete is not found', async () => {
        req.params.id = '123';

        Event.findByIdAndDelete.mockResolvedValue(null);

        await deleteEvent(req, res);

        expect(res.status).toHaveBeenCalledWith(404);
    });

    // 13. Delete event failure
    test('should return 500 if delete operation fails', async () => {
        req.params.id = '123';

        Event.findByIdAndDelete.mockRejectedValue(
            new Error('Delete failed')
        );

        await deleteEvent(req, res);

        expect(res.status).toHaveBeenCalledWith(500);
    });

    // 14. Add seats successfully
    test('should add seats to an event successfully', async () => {
        req.params.id = '123';
        req.body.seats = 50;

        Event.findByIdAndUpdate.mockResolvedValue({
            _id: '123',
            seatsAvailable: 150
        });

        await addSeats(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
    });

    // 15. Reject negative seats
    test('should reject negative seat count', async () => {
        req.body.seats = -10;

        await addSeats(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(Event.findByIdAndUpdate).not.toHaveBeenCalled();
    });

    // 16. Reject zero seats
    test('should reject zero seat count', async () => {
        req.body.seats = 0;

        await addSeats(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
    });

    // 17. Reject decimal seats
    test('should reject decimal seat count', async () => {
        req.body.seats = 2.5;

        await addSeats(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
    });

    // 18. Reject missing seats
    test('should reject missing seat count', async () => {
        await addSeats(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
    });

    // 19. Event not found while adding seats
    test('should return 404 if event is not found while adding seats', async () => {
        req.params.id = '123';
        req.body.seats = 10;

        Event.findByIdAndUpdate.mockResolvedValue(null);

        await addSeats(req, res);

        expect(res.status).toHaveBeenCalledWith(404);
    });

    // 20. Add seats database error
    test('should return 400 if adding seats fails', async () => {
        req.params.id = '123';
        req.body.seats = 10;

        Event.findByIdAndUpdate.mockRejectedValue(
            new Error('Database error')
        );

        await addSeats(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
    });

    // 21. Search by venue and category
    test('should search events by venue and category', async () => {
        req.query = {
            venue: 'Raipur',
            category: 'Technology'
        };

        Event.find.mockReturnValue({
            sort: jest.fn().mockResolvedValue([])
        });

        await searchEvents(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
    });

    // 22. Search by price range
    test('should search events by price range', async () => {
        req.query = {
            minPrice: '100',
            maxPrice: '500'
        };

        Event.find.mockReturnValue({
            sort: jest.fn().mockResolvedValue([])
        });

        await searchEvents(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
    });
});