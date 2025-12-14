const express = require("express");
const router = express.Router();

const orderController = require("../controllers/orderController");
const auth = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const { createOrderValidation } = require("../validators/orderValidator");
const validate = require("../middleware/validate");

// 🟢 Create order (User)
router.post("/", auth, createOrderValidation, validate, orderController.createOrder);

// 🟢 Get logged-in user orders
router.get("/", auth, orderController.getOrdersForUser);

// 🟢 Get single order
router.get("/:id", auth, orderController.getOrderById);

// 🟣 Admin: Get ALL orders
router.get("/admin/all", adminOnly, orderController.getAllOrders);

// 🟣 Admin: Update order status
router.put("/:id/update", adminOnly, orderController.updateOrderStatus);

module.exports = router;
