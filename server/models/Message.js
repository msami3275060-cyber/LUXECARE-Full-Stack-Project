const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, lowercase: true },
  subject: { type: String, default: "" },
  message: { type: String, required: true, maxlength: 3000 },
  status: { type: String, enum: ["New", "Read", "Closed"], default: "New" }
}, { timestamps: true });
module.exports = mongoose.model("Message", schema);
