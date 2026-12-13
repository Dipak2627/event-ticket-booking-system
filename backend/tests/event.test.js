const Event = require('../src/models/Event');

describe('Event Model Tests', () => {

    // Test 1: Create event with valid data
    test('should create an event with valid data', async () => {

        const eventData = {
            eventCode: 'EVT001',
            name: 'React Developer Conference',
            venue: 'Raipur',
            category: 'Technology',
            date: new Date(Date.now() + 86400000),
            ticketPrice: 500,
            seatsAvailable: 100
        };

        const event = new Event(eventData);

        await expect(event.validate()).resolves.toBeUndefined();

        expect(event.eventCode).toBe('EVT001');
        expect(event.seatsAvailable).toBe(100);
    });

    // Test 2: Event should not be valid without event code
    test('should not create an event without event code', async () => {

        const event = new Event({
            name: 'Test Event',
            venue: 'Raipur',
            category: 'Technology',
            date: new Date(Date.now() + 86400000),
            ticketPrice: 500,
            seatsAvailable: 100
        });

        await expect(event.validate()).rejects.toThrow('Event code is required');
    });

});