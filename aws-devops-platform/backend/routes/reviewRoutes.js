const express = require("express");
const {
  getReviews,
  addReview,
  deleteReview,
} = require("../controllers/reviewController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getReviews);
router.post("/", protect, adminOnly, addReview);
router.delete("/:id", protect, adminOnly, deleteReview);

module.exports = router;