const mongoose = require("mongoose");

const batchSchema = new mongoose.Schema(
  {
    batchName: {
      type: String,
      required: true,
    },

    courseName: {
      type: String,
      required: true,
    },

    trainerName: {
      type: String,
      required: true,
    },

    startDate: {
      type: String,
      required: true,
    },

    timing: {
      type: String,
      required: true,
    },

    students: [
      {
        studentName: String,
        email: String,
        phone: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Batch", batchSchema);