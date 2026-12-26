
const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },

    name: {
        type: String,
        required: true
    },

    city: {
        type: String,
        required: true
    },

    cuisine: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    lat: Number,
    lng: Number,

    rating: Number,

    open_hours: String,

    is_open: {
        type: Boolean,
        default: true
    },

    price_band: {
        type: Number,
        min: 1,
        max: 4
    }

}, { timestamps: true });

module.exports = mongoose.model("Restaurant", restaurantSchema);
