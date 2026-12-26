
const express = require("express");
const router = express.Router();

const Restaurant = require("../models/Restaurant");
const Dish = require("../models/Dish");

// SEARCH RESTAURANTS
router.get("/search", async (req, res) => {
    try {
        const { city, cuisine, minRating, maxPrice } = req.query;

        let filter = { is_open: true };

        if (city) {
            filter.city = new RegExp(`^${city}$`, "i");
        }

        if (cuisine) {
            filter.cuisine = new RegExp(cuisine, "i");
        }

        if (minRating) {
            filter.rating = { $gte: Number(minRating) };
        }

        if (maxPrice) {
            filter.price_band = { $lte: Number(maxPrice) };
        }

        const restaurants = await Restaurant.find(filter);

        res.status(200).json({
            count: restaurants.length,
            restaurants
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to search restaurants"
        });
    }
});

// GET RESTAURANT MENU
router.get("/:restaurantId/menu", async (req, res) => {
    try {
        const { restaurantId } = req.params;

        const restaurant = await Restaurant.findOne({
            id: restaurantId,
            is_open: true
        });

        if (!restaurant) {
            return res.status(404).json({
                message: "Restaurant not found or currently closed"
            });
        }

        const dishes = await Dish.find({
            restaurant_id: restaurantId,
            is_available: { $ne: false }
        });

        res.status(200).json({
            restaurant: restaurant.name,
            restaurant_id: restaurantId,
            count: dishes.length,
            dishes
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to get restaurant menu"
        });
    }
});

module.exports = router;
