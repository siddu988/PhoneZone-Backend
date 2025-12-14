// backend/controllers/ticketController.js
const Ticket = require("../models/Ticket"); // optional - create model if you want

exports.createTicket = async (req, res) => {
  try {
    const { subject, message } = req.body;
    // simple validation fallback
    if (!message) return res.status(400).json({ message: "Message is required" });

    // If you have a Ticket model, save to DB; otherwise just respond
    let ticketObj = {
      user: req.user ? req.user._id : null,
      subject: subject || "General",
      message,
      status: "open",
      createdAt: new Date(),
    };

    if (Ticket) {
      const ticket = await Ticket.create(ticketObj);
      return res.status(201).json({ ticket });
    }

    return res.status(201).json({ message: "Ticket received", ticket: ticketObj });
  } catch (err) {
    console.error("createTicket error:", err);
    res.status(500).json({ message: "Server error creating ticket" });
  }
};

exports.getTicketsForUser = async (req, res) => {
  try {
    if (Ticket) {
      const tickets = await Ticket.find({ user: req.user._id }).sort({ createdAt: -1 });
      return res.json({ tickets });
    }
    return res.json({ tickets: [] });
  } catch (err) {
    console.error("getTicketsForUser error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
