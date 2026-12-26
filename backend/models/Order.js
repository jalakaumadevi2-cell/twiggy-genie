
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    items: [
        {
            dish_id: {
                type: String,
                required: true
            },
            dish_name: String,
            price: Number,
            quantity: Number
        }
    ],

    total_amount: {
        type: Number,
        required: true
    },

    delivery_address: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: [
            "PLACED",
            "ACCEPTED",
            "PREPARING",
            "OUT_FOR_DELIVERY",
            "DELIVERED",
            "CANCELLED"
        ],
        default: "PLACED"
    },

    confirmation_id: {
        type: String,
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
