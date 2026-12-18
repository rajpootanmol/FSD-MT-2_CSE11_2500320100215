const Customer = require('../models/Customer');


// 1. Register a new customer
const createCustomer = async (req, res) => {

    try {

        const { customerName, email, phone, address, idProofType } = req.body;

        if (!customerName || !email || !phone || !address || !idProofType) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const customer = new Customer({
            customerName,
            email,
            phone,
            address,
            idProofType
        });

        const savedCustomer = await customer.save();

        res.status(201).json({
            message: "Customer registered successfully",
            customer: savedCustomer
        });

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// 2. Retrieve all customers
const getAllCustomers = async (req, res) => {

    try {

        const customers = await Customer.find();

        res.status(200).json({
            message: "Customers retrieved successfully",
            customers
        });

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// 3. Retrieve customer by ID
const getCustomerById = async (req, res) => {

    try {

        const customer = await Customer.findById(req.params.id);

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json({
            message: "Customer retrieved successfully",
            customer
        });

    }
    catch (error) {

        res.status(400).json({
            message: "Invalid customer ID"
        });

    }

};


// 4. Update customer details
const updateCustomer = async (req, res) => {

    try {

        const customer = await Customer.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json({
            message: "Customer updated successfully",
            customer
        });

    }
    catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

};


// 5. Delete a customer
const deleteCustomer = async (req, res) => {

    try {

        const customer = await Customer.findByIdAndDelete(req.params.id);

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json({
            message: "Customer deleted successfully"
        });

    }
    catch (error) {

        res.status(400).json({
            message: "Invalid customer ID"
        });

    }

};


// Export all controller functions
module.exports = {
    createCustomer,
    getAllCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer
};

