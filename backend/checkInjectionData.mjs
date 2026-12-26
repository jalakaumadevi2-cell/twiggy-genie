import "dotenv/config";
import mongoose from "mongoose";
import Restaurant from "./models/Restaurant.js";

async function main() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const restaurants = await Restaurant.find({})
            .select("id name city description")
            .lean();

        console.log("Total restaurants:", restaurants.length);

        for (const r of restaurants) {
            console.log("\n--------------------------");
            console.log("ID:", r.id);
            console.log("Name:", r.name);
            console.log("Description:", r.description);
        }

    } catch (error) {
        console.error(error.message);
    } finally {
        await mongoose.disconnect();
    }
}

main();