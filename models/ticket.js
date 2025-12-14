// backend/models/Ticket.js
const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false },
    subject: { type: String, default: "General" },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ["open", "pending", "closed", "resolved"],
      default: "open",
    },
    response: { type: String }, // help-desk response (optional)
    priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Ticket", ticketSchema);
