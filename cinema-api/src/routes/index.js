const express = require("express");

const router = express.Router();

router.use("/auth", require("./authRoutes"));
router.use("/movies", require("./movieRoutes"));
router.use("/orders", require("./orderRoutes"));
router.use("/users", require("./userRoutes"));

module.exports = router;