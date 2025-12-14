// backend/controllers/paymentController.js
const Order = require("../models/Order");

exports.createPaymentIntent = async (req, res) => {
  try {
    const { orderId } = req.body;
    if (!orderId) return res.status(400).json({ message: "orderId required" });

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    const paymentIntent = {
      clientSecret: `pi_mock_${Date.now()}`,
      amount: order.totalAmount,
      currency: "INR",
      orderId: order._id.toString(),
    };

    return res.json({ message: "Payment intent created", paymentIntent });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.completePayment = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { paymentMethod, transactionId } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.paymentStatus = "paid";
    order.paymentMethod = paymentMethod || "card";
    order.transactionId = transactionId || `TXN_MOCK_${Date.now()}`;
    order.paidAt = new Date();
    order.status = "confirmed";

    await order.save();
    return res.json({ message: "Payment completed", order });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.getTransactions = async (req, res) => {
  try {
    const userId = req.user && req.user.id;
    if (!userId) return res.status(400).json({ message: "No user" });

    const transactions = await Order.find({ user: userId, paymentStatus: "paid" }).sort({ paidAt: -1 });
    return res.json({ transactions });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
