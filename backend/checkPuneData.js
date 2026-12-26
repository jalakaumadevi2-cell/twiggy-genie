const mongoose = require("mongoose");
require("dotenv").config();

const Restaurant = require("./models/Restaurant");
const Dish = require("./models/Dish");

async function checkData() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const restaurants = await Restaurant.find({
            city: /^Pune$/i
        }).lean();

        console.log("Pune restaurants:", restaurants.length);

        console.log(
            "Open restaurants:",
            restaurants.filter(r => r.is_open === true).length
        );

        const restaurantIds = restaurants.map(r => r.id);

        const dishes = await Dish.find({
            restaurant_id: { $in: restaurantIds },
            name: /paneer biryani/i
        }).lean();

        console.log("\nPaneer Biryani dishes in Pune:", dishes.length);

        console.log("\nDish details:");

        console.log(JSON.stringify(
            dishes.map(d => ({
                id: d.id,
                name: d.name,
                restaurant_id: d.restaurant_id,
                veg_type: d.veg_type
            })),
            null,
            2
        ));

    } catch (error) {
        console.log(error.message);
    } finally {
        await mongoose.disconnect();
    }
}

checkData();