
const mongoose = require("mongoose");

const orderPreviewSchema = new mongoose.Schema({

    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },

    confirmation_id: {
        type: String,
        required: true,
        unique: true
    },

    items: [
        {
            dish_id: {
                type: String,
                required: true
            },
            dish_name: {
                type: String,
                required: true
            },
            price: {
                type: Number,
                required: true,
                min: 0
            },
            quantity: {
                type: Number,
                required: true,
                min: 1
            }
        }
    ],

    total_amount: {
        type: Number,
        required: true,
        min: 0
    },

    delivery_address: {
        type: String,
        required: true
    },

    // Additional confirmation required above ₹2,000
    requires_extra_confirmation: {
        type: Boolean,
        default: false
    },

    extra_confirmation_received: {
        type: Boolean,
        default: false
    },

    expiresAt: {
        type: Date,
        required: true,
        index: {
            expires: 0
        }
    },

    used: {
        type: Boolean,
        default: false
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("OrderPreview", orderPreviewSchema);
