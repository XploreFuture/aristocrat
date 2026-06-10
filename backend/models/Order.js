const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },

    customerName: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },

    items: [
      {
        saree: { type: mongoose.Schema.Types.ObjectId, ref: "Saree" },
        name: String,
        price: Number,
        quantity: Number,
      },
    ],

    totalAmount: Number,

    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed"],
      default: "Pending",
    },

    deliveryStatus: {
      type: String,
      enum: ["Pending", "Packed", "Shipped", "Delivered", "Cancelled"],
      default: "Pending",
    },

    orderSource: {
      type: String,
      default: "WhatsApp",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);