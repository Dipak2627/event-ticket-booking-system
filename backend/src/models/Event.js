const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
    {
        eventCode: {
            type: String,
            required: [true, 'Event code is required'],
            unique: true,
            trim: true,
            uppercase: true
        },

        name: {
            type: String,
            required: [true, 'Event name is required'],
            trim: true
        },

        venue: {
            type: String,
            required: [true, 'Venue is required'],
            trim: true
        },

        category: {
            type: String,
            required: [true, 'Category is required'],
            trim: true
        },

        date: {
            type: Date,
            required: [true, 'Event date is required']
        },

        ticketPrice: {
            type: Number,
            required: [true, 'Ticket price is required'],
            min: [0, 'Ticket price cannot be negative']
        },

        seatsAvailable: {
            type: Number,
            required: [true, 'Available seats are required'],
            min: [0, 'Available seats cannot be negative'],
            validate: {
                validator: Number.isInteger,
                message: 'Available seats must be an integer'
            }
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Event', eventSchema);