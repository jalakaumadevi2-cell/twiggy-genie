
const express = require("express");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const User = require("../models/User");

const router = express.Router();

router.post("/token", async (req, res) => {
  try {
    const { name, email, diet, allergens, city, budget } = req.body;

    const allowedDiets = ["veg", "jain", "eggetarian", "nonveg"];

    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Name is required" });
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: "Enter a valid email" });
    }

    if (!allowedDiets.includes(diet)) {
      return res.status(400).json({ message: "Invalid diet preference" });
    }

    if (!city || typeof city !== "string") {
      return res.status(400).json({ message: "City is required" });
    }

    if (allergens !== undefined && !Array.isArray(allergens)) {
      return res.status(400).json({ message: "Allergens must be an array" });
    }

    const parsedBudget = Number(budget);

    if (!Number.isFinite(parsedBudget) || parsedBudget <= 0) {
      return res.status(400).json({ message: "Enter a valid budget" });
    }

    const user = await User.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: crypto.randomBytes(32).toString("hex"),
      diet,
      allergens: allergens || [],
      city: city.trim(),
      address: city.trim(),
      budget: parsedBudget
    });

    console.log("Profile Created:", user._id.toString());

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    return res.status(201).json({
      message: "Profile created successfully",
      token,
      user: {
        name: user.name,
        email: user.email,
        diet: user.diet,
        allergens: user.allergens,
        city: user.city,
        budget: user.budget
      }
    });

  } catch (error) {
    console.error("Profile creation error:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "This email is already registered."
      });
    }

    return res.status(500).json({
      message: "Failed to create profile"
    });
  }
});

module.exports = router;
