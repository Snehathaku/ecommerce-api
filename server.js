const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const { logger, errorHandler, notFound } = require("./middleware/errorHandler");

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Built-in middleware
app.use(express.json());         // Parse JSON request bodies
app.use(express.urlencoded({ extended: true }));

// Custom logger middleware
app.use(logger);

// ─── Routes ───────────────────────────────────────────
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🛒 E-commerce Product Catalog API",
    version: "1.0.0",
    endpoints: {
      auth: "/api/auth",
      products: "/api/products",
    },
  });
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));

// ─── Error Handling ────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─── Start Server ──────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Environment: ${process.env.NODE_ENV || "development"}`);
});
