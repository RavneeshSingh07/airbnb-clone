const express = require('express');
const Booking = require('../models/Booking');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * Create a direct booking (without immediate payment)
 */
router.post('/', authMiddleware, async (req, res) => {
    const { property, checkIn, checkOut, name, phone, price } = req.body;

    try {
        // Date overlap check
        const conflict = await Booking.findOne({
            property,
            checkIn: { $lt: new Date(checkOut) },
            checkOut: { $gt: new Date(checkIn) }
        });

        if (conflict) {
            return res.status(400).json({ error: 'Property is unavailable for these dates' });
        }

        const booking = await Booking.create({
            property,
            user: req.user.id,
            checkIn,
            checkOut,
            name,
            phone,
            price
        });

        res.status(201).json(booking);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * Get bookings for the authenticated user
 */
router.get('/', authMiddleware, async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user.id }).populate('property');
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * Get all check-in/out dates for properties (availability)
 */
router.get('/all', async (req, res) => {
    try {
        const bookings = await Booking.find({}, 'property checkIn checkOut');
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
