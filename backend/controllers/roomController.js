const mongoose = require("mongoose");
const Room = require("../models/Room");


// 1. Add a New Room

const addRoom = async (req, res, next) => {

    try {

        const room = await Room.create(req.body);

        res.status(201).json({
            message: "Room added successfully",
            room: room
        });

    } catch (error) {

        next(error);

    }

};


// 2. Get All Rooms

const getAllRooms = async (req, res, next) => {

    try {

        const rooms = await Room.find();

        res.status(200).json({
            message: "Rooms retrieved successfully",
            count: rooms.length,
            rooms: rooms
        });

    } catch (error) {

        next(error);

    }

};


// 3. Get Room By ID

const getRoomById = async (req, res, next) => {

    try {

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid Room ID"
            });
        }

        const room = await Room.findById(req.params.id);

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        res.status(200).json({
            message: "Room retrieved successfully",
            room: room
        });

    } catch (error) {

        next(error);

    }

};


// 4. Update Room Details

const updateRoom = async (req, res, next) => {

    try {

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid Room ID"
            });
        }

        const allowedFields = [
            "roomNumber",
            "roomType",
            "pricePerNight",
            "capacity",
            "amenities",
            "status"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided for update"
            });
        }

        const room = await Room.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        res.status(200).json({
            message: "Room updated successfully",
            room: room
        });

    } catch (error) {

        next(error);

    }

};


// 5. Delete Room

const deleteRoom = async (req, res, next) => {

    try {

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid Room ID"
            });
        }

        const room = await Room.findByIdAndDelete(req.params.id);

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        res.status(200).json({
            message: "Room deleted successfully"
        });

    } catch (error) {

        next(error);

    }

};


module.exports = {
    addRoom,
    getAllRooms,
    getRoomById,
    updateRoom,
    deleteRoom
};

