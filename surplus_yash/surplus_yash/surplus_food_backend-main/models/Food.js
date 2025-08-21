const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String },
  quantity: { type: Number, required: true },
  freshnessStatus: { type: String },
  location: { type: String, required: true },
  expiryTime: { type: Date, required: true },
  provider: { type: String },
  images: [{ type: String }], // allows multiple images
  notes: { type: String },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, {
  timestamps: true // optional: adds createdAt & updatedAt
});

module.exports = mongoose.model("Food", foodSchema);
