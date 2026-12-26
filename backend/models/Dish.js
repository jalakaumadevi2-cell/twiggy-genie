
const mongoose = require("mongoose");

const dishSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },

    restaurant_id: {
        type: String,
        required: true
    },

    name: {
        type: String,
        required: true
    },

    veg_type: {
        type: String,
        enum: ["veg", "egg", "nonveg"],
        required: true
    },

    jain_friendly: {
        type: Boolean,
        default: false
    },

    spice_level: {
        type: Number,
        min: 1,
        max: 5
    },

    allergens: {
        type: [String],
        default: []
    },

    price: {
        type: Number,
        required: true
    },

    prep_minutes: {
        type: Number,
        required: true
    },

    rating: Number

}, { timestamps: true });

module.exports = mongoose.model("Dish", dishSchema);
