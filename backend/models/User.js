
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },

    password: {
        type: String,
        required: true,
        select: false
    },

    city: {
        type: String,
        required: true
    },

    address: {
        type: String,
        default: ""
    },

    diet: {
        type: String,
        enum: ["veg", "jain", "eggetarian", "nonveg"],
        required: true
    },

    allergens: {
        type: [String],
        default: []
    },

    budget: {
        type: Number,
        default: 500
    }

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
