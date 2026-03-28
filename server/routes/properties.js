const express = require('express');
const Property = require('../models/Property');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * Get all properties (public)
 */
router.get('/', async (req, res) => {
    try {
        const properties = await Property.find();
        res.json(properties);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * Get a single property by ID
 */
router.get('/:id', async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (!property) return res.status(404).json({ error: 'Property not found' });
        res.json(property);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * Get properties owned by the authenticated user
 */
router.get('/user-places', authMiddleware, async (req, res) => {
    try {
        const properties = await Property.find({ owner: req.user.id });
        res.json(properties);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * Create a new property listing
 */
router.post('/', authMiddleware, async (req, res) => {
    try {
        const property = await Property.create({
            owner: req.user.id,
            ...req.body
        });
        res.status(201).json(property);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * Update an existing property listing
 */
router.put('/:id', authMiddleware, async (req, res) => {
    const { id } = req.params;
    try {
        const property = await Property.findById(id);
        if (!property) return res.status(404).json({ error: 'Property not found' });
        if (property.owner.toString() !== req.user.id) {
            return res.status(403).json({ error: 'Not authorized' });
        }

        Object.assign(property, req.body);
        await property.save();
        res.json(property);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * Delete a property listing
 */
router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (!property) return res.status(404).json({ error: 'Property not found' });
        if (property.owner.toString() !== req.user.id) {
            return res.status(403).json({ error: 'Not authorized' });
        }

        await property.deleteOne();
        res.json({ message: 'Success' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
