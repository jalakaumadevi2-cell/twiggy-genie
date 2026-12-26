
const express = require("express");
const router = express.Router();

const Cart = require("../models/Cart");
const Dish = require("../models/Dish");
const Restaurant = require("../models/Restaurant");
const authMiddleware = require("../middleware/authMiddleware");

// ADD DISH TO CART
router.post("/add", authMiddleware, async (req, res) => {
    try {
        const { dish_id, quantity } = req.body;

        // Validate input
        if (!dish_id || !Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Provide a valid dish_id and quantity."
            });
        }

        // Find dish
        const dish = await Dish.findOne({ id: dish_id });

        if (!dish) {
            return res.status(404).json({
                message: "Dish not found"
            });
        }

        // Find restaurant
        const restaurant = await Restaurant.findOne({
            id: dish.restaurant_id
        });

        if (!restaurant || !restaurant.is_open) {
            return res.status(400).json({
                message: "This restaurant is currently closed."
            });
        }

        // Check dietary restrictions
        const diet = req.user.diet;

        if (
            (diet === "veg" && dish.veg_type !== "veg") ||
            (diet === "jain" &&
                (dish.veg_type !== "veg" || !dish.jain_friendly)) ||
            (diet === "eggetarian" && dish.veg_type === "nonveg")
        ) {
            return res.status(400).json({
                message: "This dish does not match your dietary preference."
            });
        }

        // Check allergens
        const userAllergens = req.user.allergens.map(a =>
            a.toLowerCase()
        );

        const dishAllergens = dish.allergens.map(a =>
            a.toLowerCase()
        );

        const unsafeAllergens = dishAllergens.filter(a =>
            userAllergens.includes(a)
        );

        if (unsafeAllergens.length > 0) {
            return res.status(400).json({
                message: "This dish contains your allergens.",
                allergens: unsafeAllergens
            });
        }

        // Get or create user's cart
        let cart = await Cart.findOne({
            user_id: req.user._id
        });

        if (!cart) {
            cart = new Cart({
                user_id: req.user._id,
                items: []
            });
        }

        // Add quantity if dish already exists
        const existingItem = cart.items.find(
            item => item.dish_id === dish_id
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.items.push({
                dish_id,
                quantity
            });
        }

        // Calculate total
        let total = 0;

        for (const item of cart.items) {
            const currentDish = await Dish.findOne({
                id: item.dish_id
            });

            total += currentDish.price * item.quantity;
        }

        cart.total_amount = total;

        await cart.save();

        res.status(200).json({
            message: "Dish added to cart successfully!",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add dish to cart",
            error: error.message
        });
    }
});

// VIEW USER CART
router.get("/", authMiddleware, async (req, res) => {
    try {
        const cart = await Cart.findOne({
            user_id: req.user._id
        });

        if (!cart || cart.items.length === 0) {
            return res.status(200).json({
                message: "Your cart is empty",
                items: [],
                total_amount: 0
            });
        }

        const detailedItems = [];

        for (const item of cart.items) {
            const dish = await Dish.findOne({
                id: item.dish_id
            });

            if (dish) {
                detailedItems.push({
                    dish_id: dish.id,
                    dish_name: dish.name,
                    price: dish.price,
                    quantity: item.quantity,
                    subtotal: dish.price * item.quantity
                });
            }
        }

        res.status(200).json({
            items: detailedItems,
            total_amount: detailedItems.reduce(
                (sum, item) => sum + item.subtotal, 0
            )
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to view cart",
            error: error.message
        });
    }
});

// UPDATE CART ITEM QUANTITY
router.put("/update", authMiddleware, async (req, res) => {
    try {
        const { dish_id, quantity } = req.body;

        if (!dish_id || !Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Provide a valid dish_id and quantity."
            });
        }

        const cart = await Cart.findOne({
            user_id: req.user._id
        });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        const item = cart.items.find(
            item => item.dish_id === dish_id
        );

        if (!item) {
            return res.status(404).json({
                message: "Dish not found in cart"
            });
        }

        item.quantity = quantity;

        let total = 0;

        for (const cartItem of cart.items) {
            const dish = await Dish.findOne({
                id: cartItem.dish_id
            });

            if (dish) {
                total += dish.price * cartItem.quantity;
            }
        }

        cart.total_amount = total;

        await cart.save();

        res.status(200).json({
            message: "Cart quantity updated successfully!",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update cart",
            error: error.message
        });
    }
});

// REMOVE ITEM FROM CART
router.delete("/remove/:dish_id", authMiddleware, async (req, res) => {
    try {
        const { dish_id } = req.params;

        const cart = await Cart.findOne({
            user_id: req.user._id
        });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        const existingItem = cart.items.find(
            item => item.dish_id === dish_id
        );

        if (!existingItem) {
            return res.status(404).json({
                message: "Dish not found in cart"
            });
        }

        cart.items = cart.items.filter(
            item => item.dish_id !== dish_id
        );

        let total = 0;

        for (const item of cart.items) {
            const dish = await Dish.findOne({
                id: item.dish_id
            });

            if (dish) {
                total += dish.price * item.quantity;
            }
        }

        cart.total_amount = total;

        await cart.save();

        res.status(200).json({
            message: "Dish removed successfully!",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to remove dish",
            error: error.message
        });
    }
});


module.exports = router;
