const adminMiddleware = require('../src/middleware/adminMiddleware');

describe('Admin Authorization Middleware', () => {

    // Test 1: Reject normal user
    test('should reject access for normal user', () => {

        const req = {
            user: {
                id: 'test-user-123',
                role: 'user'
            }
        };

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        const next = jest.fn();

        adminMiddleware(req, res, next);

        expect(res.status).toHaveBeenCalledWith(403);

        expect(res.json).toHaveBeenCalledWith({
            message: 'Access denied. Admin only.'
        });

        expect(next).not.toHaveBeenCalled();
    });


    // Test 2: Allow admin access
    test('should allow access for admin', () => {

        const req = {
            user: {
                id: 'admin-user-123',
                role: 'admin'
            }
        };

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        const next = jest.fn();

        adminMiddleware(req, res, next);

        expect(next).toHaveBeenCalled();

        expect(res.status).not.toHaveBeenCalled();
    });

});