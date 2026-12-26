
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const Restaurant = require("../models/Restaurant");
const Dish = require("../models/Dish");

const importData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected!");

        // Read JSON files from the main project folder
        const restaurants = JSON.parse(
            fs.readFileSync(path.join(__dirname, "../../restaurants.json"), "utf-8")
        );

        const dishes = JSON.parse(
            fs.readFileSync(path.join(__dirname, "../../dishes.json"), "utf-8")
        );

        // Check that both files contain arrays
        if (!Array.isArray(restaurants) || !Array.isArray(dishes)) {
            throw new Error("JSON files must contain arrays.");
        }

        // Insert or update restaurants using their IDs
        for (const restaurant of restaurants) {
            await Restaurant.updateOne(
                { id: restaurant.id },
                { $set: restaurant },
                { upsert: true }
            );
        }

        // Insert or update dishes using their IDs
        for (const dish of dishes) {
            await Dish.updateOne(
                { id: dish.id },
                { $set: dish },
                { upsert: true }
            );
        }

        console.log("Restaurants imported:", restaurants.length);
        console.log("Dishes imported:", dishes.length);
        console.log("Dataset import completed successfully!");

    } catch (error) {
        console.error("Import failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

importData();
