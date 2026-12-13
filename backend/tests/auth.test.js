const request = require('supertest');
const bcrypt = require('bcryptjs');

jest.mock('../src/models/User', () => ({
    findOne: jest.fn(),
    create: jest.fn()
}));

const User = require('../src/models/User');
const app = require('../src/app');

describe('User Authentication API', () => {

    beforeEach(() => {
        jest.clearAllMocks();
        process.env.JWT_SECRET = 'test_jwt_secret';
    });

    // Test 1: Successful registration
    test('should register a new user successfully', async () => {

        User.findOne.mockResolvedValue(null);

        User.create.mockResolvedValue({
            _id: 'test-user-123'
        });

        const response = await request(app)
            .post('/api/auth/register')
            .send({
                name: 'Dipak',
                email: 'dipak.test@example.com',
                password: 'Password123'
            });

        expect(response.statusCode).toBe(201);

        expect(response.body.message).toBe(
            'User registered successfully'
        );

        expect(User.findOne).toHaveBeenCalledWith({
            email: 'dipak.test@example.com'
        });

        expect(User.create).toHaveBeenCalled();
    });

    // Test 2: Missing required fields
    test('should reject registration with missing fields', async () => {

        const response = await request(app)
            .post('/api/auth/register')
            .send({
                name: 'Dipak'
            });

        expect(response.statusCode).toBe(400);
    });

    // Test 3: Invalid email
    test('should reject invalid email', async () => {

        const response = await request(app)
            .post('/api/auth/register')
            .send({
                name: 'Dipak',
                email: 'invalid-email',
                password: 'Password123'
            });

        expect(response.statusCode).toBe(400);
    });

    // Test 4: Duplicate email
    test('should reject duplicate email', async () => {

        User.findOne.mockResolvedValue({
            email: 'dipak.test@example.com'
        });

        const response = await request(app)
            .post('/api/auth/register')
            .send({
                name: 'Dipak',
                email: 'dipak.test@example.com',
                password: 'Password123'
            });

        expect(response.statusCode).toBe(409);

        expect(response.body.message).toBe(
            'User already exists'
        );
    });

    // Test 5: Successful login
    test('should login an existing user successfully', async () => {

        const hashedPassword = await bcrypt.hash(
            'Password123',
            10
        );

        User.findOne.mockResolvedValue({
            _id: 'test-user-123',
            name: 'Dipak',
            email: 'dipak.test@example.com',
            password: hashedPassword
        });

        const response = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'dipak.test@example.com',
                password: 'Password123'
            });

        expect(response.statusCode).toBe(200);

        expect(response.body.message).toBe(
            'Login successful'
        );

        expect(response.body.token).toBeDefined();
    });

});