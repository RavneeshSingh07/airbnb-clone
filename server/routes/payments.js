const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Booking = require('../models/Booking');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * Create a Stripe Checkout Session for a booking
 */
router.post('/create-checkout-session', authMiddleware, async (req, res) => {
    const { propertyId, checkIn, checkOut, name, phone, price, title, photo } = req.body;

    try {
        // Create initial pending booking
        const booking = await Booking.create({
            property: propertyId,
            user: req.user.id,
            checkIn,
            checkOut,
            name,
            phone,
            price,
            paymentStatus: 'pending'
        });

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [{
                price_data: {
                    currency: 'inr',
                    product_data: {
                        name: `Booking: ${title}`,
                        images: photo ? [photo] : [],
                        description: `Stay from ${new Date(checkIn).toLocaleDateString()} to ${new Date(checkOut).toLocaleDateString()}`,
                    },
                    unit_amount: price * 100, // Amount in paise
                },
                quantity: 1,
            }],
            mode: 'payment',
            success_url: `${process.env.CLIENT_URL}/booking/success/${booking._id}`,
            cancel_url: `${process.env.CLIENT_URL}/booking/cancel?id=${booking._id}`,
            metadata: { bookingId: booking._id.toString() },
            client_reference_id: req.user.id
        });

        // Store session ID in booking
        booking.stripeSessionId = session.id;
        await booking.save();

        res.json({ url: session.url });
    } catch (err) {
        console.error('Stripe Checkout Error:', err);
        res.status(500).json({ error: 'Failed to initiate payment' });
    }
});

/**
 * Handle Stripe Webhook Events
 */
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
    const signature = req.headers['stripe-signature'];
    let event;

    try {
        event = stripe.webhooks.constructEvent(req.body, signature, process.env.STRIPE_WEBHOOK_SECRET);
    } catch (err) {
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === 'checkout.session.completed') {
        const session = event.data.object;
        const bookingId = session.metadata.bookingId;

        try {
            await Booking.findByIdAndUpdate(bookingId, { paymentStatus: 'paid' });
            console.log(`✅ Payment verified for booking: ${bookingId}`);
        } catch (err) {
            console.error('Database Update Error:', err);
        }
    }

    res.json({ received: true });
});

module.exports = router;
