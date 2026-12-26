
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

require("dotenv").config();

// Routes
const authRoutes = require("./routes/authRoutes");
const restaurantRoutes = require("./routes/restaurantRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const evalRoutes = require("./routes/evalRoutes");

// Database
const connectDB = require("./config/db");

// Middleware
const authMiddleware = require("./middleware/authMiddleware");

const app = express();

// Global middleware
app.use(cors());
app.use(express.json());

// Public routes
app.use("/api/auth", authRoutes);
app.use("/api/restaurants", restaurantRoutes);
app.use("/api/eval", evalRoutes);

// Protected routes
app.use("/api/cart", authMiddleware, cartRoutes);
app.use("/api/orders", authMiddleware, orderRoutes);
app.use("/api/agent", authMiddleware, require("./routes/agentRoutes"));

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Twiggy Genie API!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        const { createMcpHandler } =
            await import("@modelcontextprotocol/server");

        const { toNodeHandler } =
            await import("@modelcontextprotocol/node");

        const { createMcpServer } =
            await import("./mcpServer.mjs");

        const mcpHandler = createMcpHandler(createMcpServer);
        const nodeHandler = toNodeHandler(mcpHandler);

        app.all("/mcp", authMiddleware, (req, res) => {
            try {
                console.log("MCP authenticated user:", req.user?._id);
                const token = req.headers.authorization.split(" ")[1];
                const decoded = jwt.decode(token);

                req.auth = {
                    token: token,
                    clientId: req.user._id.toString(),
                    scopes: ["mcp"],
                    expiresAt: decoded.exp
                };

                void nodeHandler(req, res, req.body);

            } catch (error) {
                return res.status(401).json({
                    message: "MCP authentication failed"
                });
            }
        });

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log("MCP endpoint available at /mcp");
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
