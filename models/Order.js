// backend/models/orderModel.js
const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({
  productId: { 
    type: String, 
    required: true 
},
  name: { 
    type: String, 
    required: true 
},
  price: { 
    type: Number, 
    required: true 
},
  quantity: { 
    type: Number, 
    required: true, 
    default: 1 
},
  image: String,
});

const orderSchema = new mongoose.Schema(
  {
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User", 
        required: false 
    },
    items: [orderItemSchema],
    totalAmount: { 
        type: Number, 
        required: true 
    },
    status: { 
        type: String, 
        default: "pending" 
    }, // pending, confirmed, shipped, delivered
    paymentStatus: { 
        type: String, 
        default: "pending" 
    }, // pending, paid, failed
    paymentMethod: { 
        type: String, 
        default: "cod" 
    },
    transactionId: String,
    paidAt: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);

