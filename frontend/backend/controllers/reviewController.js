// const Review = require("../models/Review");

// exports.getReviews = async (req, res) => {
//   try {
//     const reviews = await Review.find();

//     res.json(reviews);
//   } catch (error) {
//     res.status(500).json({ message: "Failed to fetch reviews" });
//   }
// };

// exports.addReview = async (req, res) => {
//   try {
//     const review = await Review.create(req.body);

//     res.status(201).json({
//       message: "Review added successfully",
//       review,
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Failed to add review" });
//   }
// };
const Review = require("../models/Review");

const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch reviews" });
  }
};

const addReview = async (req, res) => {
  try {
    const review = await Review.create(req.body);

    res.status(201).json({
      message: "Review added successfully",
      review,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to add review" });
  }
};

const deleteReview = async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.id);

    res.json({
      message: "Review deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete review" });
  }
};

module.exports = {
  getReviews,
  addReview,
  deleteReview,
};