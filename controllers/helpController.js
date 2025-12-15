exports.sendHelp = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    const ticket = {
      name: name || "Guest",
      email: email || "No email",
      message,
      createdAt: new Date(),
    };

    return res.status(201).json({
      message: "Help request submitted",
      ticket,
    });
  } catch (err) {
    console.error("Help error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
