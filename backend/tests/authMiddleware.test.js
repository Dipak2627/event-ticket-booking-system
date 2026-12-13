const jwt = require('jsonwebtoken');
const authMiddleware = require('../src/middleware/authMiddleware');

describe('Authentication Middleware', () => {

    beforeEach(() => {
        process.env.JWT_SECRET = 'test_jwt_secret';
    });

    // Test 1: Reject request without token
    test('should reject request without token', () => {

        const req = {
            headers: {}
        };

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        const next = jest.fn();

        authMiddleware(req, res, next);

        expect(res.status).toHaveBeenCalledWith(401);

        expect(res.json).toHaveBeenCalledWith({
            message: 'Access denied. No token provided.'
        });

        expect(next).not.toHaveBeenCalled();
    });


    // Test 2: Allow request with valid token
    test('should allow request with valid token', () => {

        const token = jwt.sign(
            {
                id: 'test-user-123',
                role: 'user'
            },
            process.env.JWT_SECRET
        );

        const req = {
            headers: {
                authorization: `Bearer ${token}`
            }
        };

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        const next = jest.fn();

        authMiddleware(req, res, next);

        expect(next).toHaveBeenCalled();

        expect(req.user.id).toBe('test-user-123');

        expect(req.user.role).toBe('user');
    });


    // Test 3: Reject invalid token
    test('should reject invalid token', () => {

        const req = {
            headers: {
                authorization: 'Bearer invalidtoken'
            }
        };

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        const next = jest.fn();

        authMiddleware(req, res, next);

        expect(res.status).toHaveBeenCalledWith(401);

        expect(res.json).toHaveBeenCalledWith({
            message: 'Invalid or expired token.'
        });

        expect(next).not.toHaveBeenCalled();
    });

});