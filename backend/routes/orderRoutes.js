
const Order = require("../models/Order");
const express = require("express");
const crypto = require("crypto");

const router = express.Router();

const Cart = require("../models/Cart");
const Dish = require("../models/Dish");
const Restaurant = require("../models/Restaurant");
const OrderPreview = require("../models/OrderPreview");
const authMiddleware = require("../middleware/authMiddleware");

// PREVIEW ORDER
router.post("/preview", authMiddleware, async (req, res) => {
    try {
        const userId = req.user._id;

        const cart = await Cart.findOne({ user_id: userId });

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                message: "Your cart is empty."
            });
        }

        const deliveryAddress =
            req.body.delivery_address || req.user.address;

        if (!deliveryAddress || !deliveryAddress.trim()) {
            return res.status(400).json({
                message: "Please provide a delivery address."
            });
        }

        const previewItems = [];
        let total = 0;

        for (const item of cart.items) {
            const dish = await Dish.findOne({
                id: item.dish_id
            });

            if (!dish) {
                return res.status(400).json({
                    message: `Dish ${item.dish_id} is unavailable.`
                });
            }

            const restaurant = await Restaurant.findOne({
                id: dish.restaurant_id
            });

            if (!restaurant || !restaurant.is_open) {
                return res.status(400).json({
                    message: `${restaurant?.name || "Restaurant"} is closed.`
                });
            }

            // Recheck dietary restrictions
            const diet = req.user.diet;

            if (
                (diet === "veg" && dish.veg_type !== "veg") ||
                (diet === "jain" &&
                    (dish.veg_type !== "veg" || !dish.jain_friendly)) ||
                (diet === "eggetarian" && dish.veg_type === "nonveg")
            ) {
                return res.status(400).json({
                    message: `${dish.name} violates your dietary preference.`
                });
            }

            // Recheck allergens
            const userAllergens = req.user.allergens.map(a =>
                a.toLowerCase()
            );

            const unsafe = dish.allergens.some(a =>
                userAllergens.includes(a.toLowerCase())
            );

            if (unsafe) {
                return res.status(400).json({
                    message: `${dish.name} contains an allergen from your profile.`
                });
            }

            const subtotal = dish.price * item.quantity;
            total += subtotal;

            previewItems.push({
                dish_id: dish.id,
                dish_name: dish.name,
                price: dish.price,
                quantity: item.quantity
            });
        }

        // Generate a unique confirmation ID
        const confirmationId = crypto.randomUUID();

        // Confirmation expires in 5 minutes
        const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

        const preview = await OrderPreview.create({
            user_id: userId,
            confirmation_id: confirmationId,
            items: previewItems,
            total_amount: total,
            delivery_address: deliveryAddress,
            expiresAt
        });

        res.status(200).json({
            message: "Order preview generated. Please review and confirm.",
            confirmation_id: preview.confirmation_id,
            items: preview.items,
            total_amount: preview.total_amount,
            delivery_address: preview.delivery_address,
            expiresAt: preview.expiresAt,
            requires_extra_confirmation: total > 2000,
            order_placed: false
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to preview order",
            error: error.message
        });
    }
});

// PLACE ORDER AFTER CONFIRMATION
router.post("/place", authMiddleware, async (req, res) => {
    try {
        const { confirmation_id, confirm_large_order } = req.body;

        if (!confirmation_id) {
            return res.status(400).json({
                message: "Confirmation ID is required."
            });
        }

        // Find preview belonging to this user
        const preview = await OrderPreview.findOne({
            confirmation_id,
            user_id: req.user._id
        });

        if (!preview) {
            return res.status(404).json({
                message: "Invalid confirmation ID."
            });
        }

        if (preview.used) {
            return res.status(400).json({
                message: "This confirmation ID has already been used."
            });
        }

        if (preview.expiresAt <= new Date()) {
            return res.status(400).json({
                message: "Confirmation ID has expired. Please preview again."
            });
        }

        // Require extra confirmation above ₹2000
        if (
            preview.total_amount > 2000 &&
            confirm_large_order !== true
        ) {
            return res.status(400).json({
                message: "Order exceeds ₹2000. Please confirm again.",
                requires_extra_confirmation: true
            });
        }

        // Atomically claim the confirmation ID
        const claimedPreview = await OrderPreview.findOneAndUpdate(
            {
                _id: preview._id,
                used: false,
                expiresAt: { $gt: new Date() }
            },
            { $set: { used: true } },
            { new: true }
        );

        if (!claimedPreview) {
            return res.status(400).json({
                message: "Confirmation ID is expired or already used."
            });
        }

        // Create order
        const order = await Order.create({
            user_id: req.user._id,
            items: claimedPreview.items,
            total_amount: claimedPreview.total_amount,
            delivery_address: claimedPreview.delivery_address,
            confirmation_id: claimedPreview.confirmation_id,
            status: "PLACED"
        });

        // Clear user's cart
        await Cart.findOneAndUpdate(
            { user_id: req.user._id },
            { $set: { items: [], total_amount: 0 } }
        );

        res.status(201).json({
            message: "Order placed successfully!",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to place order",
            error: error.message
        });
    }
});

// TRACK ORDER
router.get("/track/:orderId", authMiddleware, async (req, res) => {
    try {
        const { orderId } = req.params;

        const order = await Order.findOne({
            _id: orderId,
            user_id: req.user._id
        });

        if (!order) {
            return res.status(404).json({
                message: "Order not found."
            });
        }

        res.status(200).json({
            message: "Order tracking details",
            order_id: order._id,
            status: order.status,
            items: order.items,
            total_amount: order.total_amount,
            delivery_address: order.delivery_address
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to track order",
            error: error.message
        });
    }
});

// SIMULATE NEXT ORDER STATUS
router.post("/simulate-next/:orderId", authMiddleware, async (req, res) => {
    try {
        const order = await Order.findOne({
            _id: req.params.orderId,
            user_id: req.user._id
        });

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        const statusFlow = [
            "PLACED",
            "ACCEPTED",
            "PREPARING",
            "OUT_FOR_DELIVERY",
            "DELIVERED"
        ];

        const currentIndex = statusFlow.indexOf(order.status);

        if (currentIndex === -1 || currentIndex === statusFlow.length - 1) {
            return res.status(400).json({
                message: "Order cannot be advanced further",
                status: order.status
            });
        }

        order.status = statusFlow[currentIndex + 1];

        await order.save();

        res.status(200).json({
            message: "Order status updated successfully",
            order_id: order._id,
            status: order.status
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update order status",
            error: error.message
        });
    }
});

// CANCEL ORDER
router.patch("/cancel/:orderId", authMiddleware, async (req, res) => {
    try {
        const order = await Order.findOne({
            _id: req.params.orderId,
            user_id: req.user._id
        });

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        if (!["PLACED", "ACCEPTED"].includes(order.status)) {
            return res.status(400).json({
                message: "Order cannot be cancelled at this stage",
                status: order.status
            });
        }

        order.status = "CANCELLED";
        await order.save();

        res.status(200).json({
            message: "Order cancelled successfully",
            order_id: order._id,
            status: order.status
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to cancel order",
            error: error.message
        });
    }
});


module.exports = router;
