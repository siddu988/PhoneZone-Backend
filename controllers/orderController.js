const Order = require("../models/Order");

// -------------------------
// CREATE ORDER (USER)
// -------------------------
exports.createOrder = async (req, res) => {
  try {
    const {
      items,
      totalAmount,
      paymentMethod,
      paymentDetails,
      address
    } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Items are required" });
    }

    const order = await Order.create({
      user: req.user ? req.user.id : null,
      items,
      totalAmount,
      paymentMethod: paymentMethod || "cod",
      paymentStatus: paymentMethod === "cod" ? "pending" : "initiated",
      transactionId: paymentDetails?.transactionId || null,
      address: address || {},
    });

    return res.status(201).json({ order });
  } catch (err) {
    console.error("createOrder error:", err);
    return res.status(500).json({ message: "Server error creating order" });
  }
};

// -------------------------
// GET ORDERS FOR LOGGED-IN USER
// -------------------------
exports.getOrdersForUser = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    return res.json({ orders });
  } catch (err) {
    console.error("getOrdersForUser error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// -------------------------
// GET SINGLE ORDER
// -------------------------
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order)
      return res.status(404).json({ message: "Order not found" });

    // block users viewing others' orders
    if (
      req.user.role !== "admin" &&
      order.user.toString() !== req.user.id.toString()
    ) {
      return res.status(403).json({ message: "Forbidden" });
    }

    return res.json({ order });
  } catch (err) {
    console.error("getOrderById error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// -------------------------
// ADMIN: GET ALL ORDERS
// -------------------------
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .sort({ createdAt: -1 });

    return res.json({ orders });
  } catch (err) {
    console.error("getAllOrders error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// -------------------------
// ADMIN: UPDATE ORDER STATUS
// -------------------------
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order)
      return res.status(404).json({ message: "Order not found" });

    if (status) order.status = status;
    if (paymentStatus) order.paymentStatus = paymentStatus;

    await order.save();

    return res.json({ message: "Order updated", order });
  } catch (err) {
    console.error("updateOrderStatus error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};
