const router = require("express").Router();
const { body, validationResult } = require("express-validator");
const Booking = require("../models/Booking");
const Order = require("../models/Order");
const code = prefix => `${prefix}-${Math.random().toString(36).slice(2, 9).toUpperCase()}`;

router.post("/", [
  body("name").trim().isLength({ min: 2, max: 100 }),
  body("email").isEmail().normalizeEmail(),
  body("phone").trim().isLength({ min: 7, max: 30 }),
  body("service").trim().notEmpty(),
  body("date").isISO8601(),
  body("time").trim().notEmpty(),
  body("notes").optional().isLength({ max: 1200 })
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: "Please complete all required fields correctly." });
    const booking = await Booking.create({ ...req.body, bookingCode: code("LUX") });
    await Order.create({ orderCode: code("ORD"), customerName: booking.name, customerEmail: booking.email, service: booking.service, booking: booking._id, status: "Received" });
    res.status(201).json({ message: "Booking request received.", booking: { bookingCode: booking.bookingCode, status: booking.status } });
  } catch (e) { next(e); }
});
module.exports = router;
