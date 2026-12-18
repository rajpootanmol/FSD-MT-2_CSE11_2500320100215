const Booking = require('../models/Booking');
const Customer = require('../models/Customer');
const Room = require('../models/Room');

const mongoose = require('mongoose');


// 1. Create a new booking

const createBooking = async (req, res) => {

    try {

        const {
            customerId,
            roomId,
            checkInDate,
            checkOutDate,
            numberOfGuests,
            totalAmount
        } = req.body;


        // Check required fields

        if (!customerId || !roomId || !checkInDate ||
            !checkOutDate || !numberOfGuests || totalAmount === undefined) {

            return res.status(400).json({
                message: "All fields are required"
            });

        }


        // Validate ObjectIds

        if (!mongoose.isValidObjectId(customerId) ||
            !mongoose.isValidObjectId(roomId)) {

            return res.status(400).json({
                message: "Invalid customer ID or room ID"
            });

        }


        // Check customer exists

        const customer = await Customer.findById(customerId);

        if (!customer) {

            return res.status(404).json({
                message: "Customer not found"
            });

        }


        // Check room exists

        const room = await Room.findById(roomId);

        if (!room) {

            return res.status(404).json({
                message: "Room not found"
            });

        }


        // Validate dates

        const checkIn = new Date(checkInDate);
        const checkOut = new Date(checkOutDate);

        if (isNaN(checkIn.getTime()) || isNaN(checkOut.getTime())) {

            return res.status(400).json({
                message: "Invalid booking dates"
            });

        }

        if (checkOut <= checkIn) {

            return res.status(400).json({
                message: "Check-out date must be after check-in date"
            });

        }


        // Create booking

        const booking = new Booking({

            customerId,
            roomId,
            checkInDate,
            checkOutDate,
            numberOfGuests,
            totalAmount

        });


        const savedBooking = await booking.save();


        res.status(201).json({

            message: "Booking created successfully",
            booking: savedBooking

        });

    }

    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};



// 2. Retrieve all bookings

const getAllBookings = async (req, res) => {

    try {

        const bookings = await Booking.find()
            .populate('customerId')
            .populate('roomId');

        res.status(200).json({

            message: "Bookings retrieved successfully",
            bookings

        });

    }

    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};



// 3. Retrieve booking by ID

const getBookingById = async (req, res) => {

    try {

        const booking = await Booking.findById(req.params.id)
            .populate('customerId')
            .populate('roomId');

        if (!booking) {

            return res.status(404).json({
                message: "Booking not found"
            });

        }

        res.status(200).json({

            message: "Booking retrieved successfully",
            booking

        });

    }

    catch (error) {

        res.status(400).json({
            message: "Invalid booking ID"
        });

    }

};



// 4. Retrieve bookings by customer ID

const getBookingsByCustomer = async (req, res) => {

    try {

        const customerId = req.params.customerId;

        if (!mongoose.isValidObjectId(customerId)) {

            return res.status(400).json({
                message: "Invalid customer ID"
            });

        }

        const bookings = await Booking.find({ customerId })
            .populate('customerId')
            .populate('roomId');

        res.status(200).json({

            message: "Customer bookings retrieved successfully",
            bookings

        });

    }

    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};



// 5. Cancel a booking

const cancelBooking = async (req, res) => {

    try {

        const booking = await Booking.findById(req.params.id);

        if (!booking) {

            return res.status(404).json({
                message: "Booking not found"
            });

        }


        if (booking.bookingStatus === 'Cancelled') {

            return res.status(400).json({
                message: "Booking is already cancelled"
            });

        }


        booking.bookingStatus = 'Cancelled';

        await booking.save();


        res.status(200).json({

            message: "Booking cancelled successfully",
            booking

        });

    }

    catch (error) {

        res.status(400).json({
            message: "Invalid booking ID"
        });

    }

};



// Export functions

module.exports = {

    createBooking,
    getAllBookings,
    getBookingById,
    getBookingsByCustomer,
    cancelBooking

};


