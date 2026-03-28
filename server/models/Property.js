const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    address: { type: String, required: true },
    photos: { type: [String] },
    description: { type: String },
    perks: { type: [String] },
    extraInfo: { type: String },
    checkIn: { type: Number },
    checkOut: { type: Number },
    maxGuests: { type: Number },
    price: { type: Number },
    lat: { type: Number },
    lng: { type: Number },
    rating: { type: Number, default: 4.5 },
}, { timestamps: true });

module.exports = mongoose.model('Property', propertySchema);
