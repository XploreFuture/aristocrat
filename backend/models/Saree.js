const mongoose = require("mongoose");

const sareeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    price: { type: Number, required: true },
    discountPrice: Number,
    stock: { type: Number, default: 0 },
    fabric: String,
    color: String,
    description: String,
    images: [String],
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Saree", sareeSchema);