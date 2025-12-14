// models/HelpTicket.js
const mongoose = require("mongoose");

const helpSchema = new mongoose.Schema(
  {
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User" 
    },
    subject: String,
    message: String,
    status: { 
        type: String, 
        default: "open" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("HelpTicket", helpSchema);
