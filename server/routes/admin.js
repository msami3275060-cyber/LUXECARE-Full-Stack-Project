const router = require("express").Router();
const { requireAuth, requireAdmin } = require("../middleware/auth");
const Booking = require("../models/Booking");
const Order = require("../models/Order");
const Message = require("../models/Message");
router.use(requireAuth, requireAdmin);

router.get("/stats", async (_req, res, next) => {
  try {
    const [totalBookings, pendingBookings, activeOrders, totalMessages] = await Promise.all([
      Booking.countDocuments(), Booking.countDocuments({ status: "Pending" }),
      Order.countDocuments({ status: { $in: ["Received", "In Progress", "Ready for Collection"] } }),
      Message.countDocuments()
    ]);
    res.json({ totalBookings, pendingBookings, activeOrders, totalMessages });
  } catch (e) { next(e); }
});
router.get("/bookings", async (_req, res, next) => {
  try { res.json({ bookings: await Booking.find().sort({ createdAt: -1 }).limit(100) }); }
  catch (e) { next(e); }
});
router.patch("/bookings/:id", async (req, res, next) => {
  try {
    const allowed = ["Pending", "Confirmed", "Completed", "Cancelled"];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: "Invalid booking status." });
    const booking = await Booking.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!booking) return res.status(404).json({ message: "Booking not found." });
    res.json({ booking });
  } catch (e) { next(e); }
});
router.get("/orders", async (_req, res, next) => {
  try { res.json({ orders: await Order.find().sort({ createdAt: -1 }).limit(100) }); }
  catch (e) { next(e); }
});
router.patch("/orders/:id", async (req, res, next) => {
  try {
    const allowed = ["Received", "In Progress", "Ready for Collection", "Completed"];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: "Invalid order status." });
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!order) return res.status(404).json({ message: "Order not found." });
    res.json({ order });
  } catch (e) { next(e); }
});
module.exports = router;
