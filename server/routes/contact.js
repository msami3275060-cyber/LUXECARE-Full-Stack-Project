const router = require("express").Router();
const { body, validationResult } = require("express-validator");
const Message = require("../models/Message");
router.post("/", [
  body("name").trim().isLength({ min: 2, max: 100 }),
  body("email").isEmail().normalizeEmail(),
  body("subject").optional().isLength({ max: 150 }),
  body("message").trim().isLength({ min: 5, max: 3000 })
], async (req, res, next) => {
  try {
    if (!validationResult(req).isEmpty()) return res.status(400).json({ message: "Please check your details and try again." });
    const message = await Message.create(req.body);
    res.status(201).json({ message: "Message received.", id: message._id });
  } catch (e) { next(e); }
});
module.exports = router;
