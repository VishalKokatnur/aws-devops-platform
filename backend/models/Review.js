// const mongoose = require("mongoose");

// const reviewSchema = new mongoose.Schema({
//   studentName: String,
//   review: String,
//   rating: Number,
// });

// module.exports = mongoose.model("Review", reviewSchema);
const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: true,
    },
    course: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
    },
    review: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Review", reviewSchema);