const express = require("express");

const dotenv = require("dotenv");

const cors = require("cors");

const connectDB = require("./config/db");


// Load environment variables

dotenv.config();


// Create Express Application

const app = express();


// Middleware

app.use(express.json());

app.use(cors());


// Connect Database

connectDB();


// Root Route

app.get("/", (req, res) => {

    res.send("Welcome to Hotel Room Booking Management System API");

});


// Room Routes

app.use("/api/rooms", require("./routes/roomRoutes"));

// Customer Routes

app.use("/api/customers", require("./routes/customerRoutes"));

// Booking Routes

app.use("/api/bookings", require("./routes/bookingRoutes"));


// Error Handling Middleware

app.use((err, req, res, next) => {

    console.log(err);

    if (err.code === 11000) {
        return res.status(400).json({
            message: "Room number already exists"
        });
    }

    if (err.name === "ValidationError") {
        return res.status(400).json({
            message: "Validation Error",
            error: err.message
        });
    }

    res.status(500).json({
        message: "Internal Server Error",
        error: err.message
    });

});


// Start Server

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});

