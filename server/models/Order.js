const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  orderCode: { type: String, unique: true, required: true },
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true, lowercase: true },
  service: { type: String, required: true },
  status: { type: String, enum: ["Received", "In Progress", "Ready for Collection", "Completed"], default: "Received" },
  booking: { type: mongoose.Schema.Types.ObjectId, ref: "Booking", default: null }
}, { timestamps: true });
module.exports = mongoose.model("Order", schema);
