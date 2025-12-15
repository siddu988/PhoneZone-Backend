const express = require("express");
const router = express.Router();

const tickets = [];

router.post("/", (req, res) => {
  const { message } = req.body;

  if (!message) return res.status(400).json({ error: "Message is required" });

  const ticket = {
    id: tickets.length + 1,
    message,
    createdAt: new Date(),
  };

  tickets.push(ticket);

  res.status(201).json({
    message: "Ticket received",
    ticket
  });
});

router.get("/", (req, res) => {
  res.json({ tickets });
});

module.exports = router;
