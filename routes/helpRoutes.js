// routes/helpRoutes.js
// backend/routes/helpRoutes.js
const express = require("express");
const router = express.Router();

const ticketController = require("../controllers/ticketController");
const auth = require("../middleware/authMiddleware"); // or "../middleware/auth" if that's your filename
const { createTicketValidation } = require("../validators/ticketValidator");
const validate = require("../middleware/validate");

// Create ticket (protected)
router.post("/", auth, createTicketValidation, validate, ticketController.createTicket);

// Get tickets for current user (protected)
router.get("/", auth, ticketController.getTicketsForUser);

module.exports = router;
