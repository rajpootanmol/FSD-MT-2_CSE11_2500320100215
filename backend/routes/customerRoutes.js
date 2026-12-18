const express = require('express');

const router = express.Router();

const {
    createCustomer,
    getAllCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer
} = require('../controllers/customerController');


// POST - Register a customer
router.post('/', createCustomer);


// GET - Retrieve all customers
router.get('/', getAllCustomers);


// GET - Retrieve customer by ID
router.get('/:id', getCustomerById);


// PUT - Update customer
router.put('/:id', updateCustomer);


// DELETE - Delete customer
router.delete('/:id', deleteCustomer);


module.exports = router;

