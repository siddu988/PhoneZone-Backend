// routes/ticketRoutes.js
const express = require("express");
const router = express.Router();

// simple in-memory store (resets when server restarts)
const tickets = [];

// POST /api/tickets  → create a new helpdesk ticket
router.post("/", (req, res) => {
  const { message } = req.body;

  if (!message || !message.trim()) {
    return res.status(400).json({ error: "Message is required" });
  }

  const ticket = {
    id: tickets.length + 1,
    message: message.trim(),
    createdAt: new Date()
  };

  tickets.push(ticket);

  return res.status(201).json({
    message: "Ticket received ✅",
    ticket
  });
});

// GET /api/tickets  → list all tickets
router.get("/", (req, res) => {
  if (!tickets.length) {
    return res.json({
      message: "No tickets yet",
      tickets: []
    });
  }

  return res.json({ tickets });
});

module.exports = router;

