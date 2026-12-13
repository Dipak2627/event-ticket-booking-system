const Booking = require('../src/models/Booking');

describe('Booking Model Tests', () => {

    const validBookingData = {
        user: '507f1f77bcf86cd799439011',
        event: '507f1f77bcf86cd799439012',
        ticketCount: 2,
        totalAmount: 1000
    };

    // Test 1: Valid booking
    test('should create a booking with valid data', async () => {
        const booking = new Booking(validBookingData);

        await expect(booking.validate()).resolves.toBeUndefined();

        expect(booking.ticketCount).toBe(2);
        expect(booking.totalAmount).toBe(1000);
        expect(booking.status).toBe('confirmed');
    });

    // Test 2: User is required
    test('should require user ID', async () => {
        const booking = new Booking({
            ...validBookingData,
            user: undefined
        });

        await expect(booking.validate()).rejects.toThrow('User is required');
    });

    // Test 3: Event is required
    test('should require event ID', async () => {
        const booking = new Booking({
            ...validBookingData,
            event: undefined
        });

        await expect(booking.validate()).rejects.toThrow('Event is required');
    });

    // Test 4: Ticket count must be at least 1
    test('should reject zero tickets', async () => {
        const booking = new Booking({
            ...validBookingData,
            ticketCount: 0
        });

        await expect(booking.validate()).rejects.toThrow();
    });

    // Test 5: Ticket count must be integer
    test('should reject decimal ticket count', async () => {
        const booking = new Booking({
            ...validBookingData,
            ticketCount: 2.5
        });

        await expect(booking.validate()).rejects.toThrow();
    });

    // Test 6: Total amount cannot be negative
    test('should reject negative total amount', async () => {
        const booking = new Booking({
            ...validBookingData,
            totalAmount: -500
        });

        await expect(booking.validate()).rejects.toThrow();
    });

    // Test 7: Default status should be confirmed
    test('should set default booking status to confirmed', () => {
        const booking = new Booking(validBookingData);

        expect(booking.status).toBe('confirmed');
    });

});
