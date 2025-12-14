// controllers/razorpayController.js

// NOTE: This is a lightweight mock controller for testing.
// Replace simulation parts with real Razorpay/DB logic later.

const Order = null; // keep null for now — replace with: require("../models/Order");

exports.createOrder = async (req, res) => {
  try {
    // example: client sends { amount, currency, receipt }
    const { amount = 1000, currency = "INR", receipt } = req.body || {};
    const mockOrder = {
      id: `order_mock_${Date.now()}`,
      amount,
      currency,
      receipt: receipt || `rcpt_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    return res.json({ ok: true, message: "createOrder (mock)", order: mockOrder });
  } catch (err) {
    console.error("createOrder error:", err);
    res.status(500).json({ message: "Server error in createOrder" });
  }
};

exports.verifyPayment = async (req, res) => {
  try {
    // example body: { orderId, paymentId, signature }
    const payload = req.body || {};
    // In real flow you verify the signature here
    return res.json({ ok: true, message: "verifyPayment (mock)", payload });
  } catch (err) {
    console.error("verifyPayment error:", err);
    res.status(500).json({ message: "Server error in verifyPayment" });
  }
};

exports.webhookHandler = async (req, res) => {
  try {
    // We expect raw body for signature verification. The route attaches req.rawBody.
    const raw = req.rawBody || req.body || "";
    console.log("Webhook raw:", typeof raw === "string" ? raw.slice(0, 200) : raw);
    // For now just respond 200 so Razorpay/webhook tester is happy
    return res.status(200).json({ ok: true, message: "webhook received" });
  } catch (err) {
    console.error("webhookHandler error:", err);
    res.status(500).json({ message: "Server error in webhook" });
  }
};
