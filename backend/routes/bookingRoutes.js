const express = require('express');

const router = express.Router();

const {

    createBooking,
    getAllBookings,
    getBookingById,
    getBookingsByCustomer,
    cancelBooking

} = require('../controllers/bookingController');


// POST - Create booking

router.post('/', createBooking);


// GET - Retrieve all bookings

router.get('/', getAllBookings);


// GET - Retrieve bookings by customer ID

router.get('/customer/:customerId', getBookingsByCustomer);


// GET - Retrieve booking by ID

router.get('/:id', getBookingById);


// PUT - Cancel booking

router.put('/:id/cancel', cancelBooking);


module.exports = router;

