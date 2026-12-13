const router = require("express").Router();
const Order = require("../models/Order");
router.get("/track/:code", async (req, res, next) => {
  try {
    const order = await Order.findOne({ orderCode: req.params.code.toUpperCase() }).select("orderCode customerName service status createdAt updatedAt");
    if (!order) return res.status(404).json({ message: "No order was found with that reference code." });
    res.json({ order });
  } catch (e) { next(e); }
});
module.exports = router;
