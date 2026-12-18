const express = require("express");

const router = express.Router();

const {
    addRoom,
    getAllRooms,
    getRoomById,
    updateRoom,
    deleteRoom
} = require("../controllers/roomController");


// POST - Add a new room

router.post("/", addRoom);


// GET - Retrieve all rooms

router.get("/", getAllRooms);


// GET - Retrieve room by ID

router.get("/:id", getRoomById);


// PUT - Update room details

router.put("/:id", updateRoom);


// DELETE - Delete a room

router.delete("/:id", deleteRoom);


module.exports = router;

