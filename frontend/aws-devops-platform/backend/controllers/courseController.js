// const Enquiry = require("../models/Enquiry");

// // CREATE ENQUIRY
// const createEnquiry = async (req, res) => {
//   try {
//     const { name, email, phone, course, message } = req.body;

//     const enquiry = await Enquiry.create({
//       name,
//       email,
//       phone,
//       course,
//       message,
//     });

//     res.status(201).json({
//       success: true,
//       message: "Enquiry submitted successfully",
//       enquiry,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // GET ALL ENQUIRIES
// const getEnquiries = async (req, res) => {
//   try {
//     const enquiries = await Enquiry.find().sort({ createdAt: -1 });

//     res.status(200).json({
//       success: true,
//       enquiries,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// module.exports = {
//   createEnquiry,
//   getEnquiries,
// };

const Course = require("../models/Course");

const addCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);

    res.status(201).json({
      message: "Course added successfully",
      course,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add course",
      error: error.message,
    });
  }
};

const getCourses = async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch courses",
      error: error.message,
    });
  }
};

const updateCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.status(200).json({
      message: "Course updated successfully",
      course,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update course",
      error: error.message,
    });
  }
};

const deleteCourse = async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Course deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete course",
      error: error.message,
    });
  }
};

module.exports = {
  addCourse,
  getCourses,
  updateCourse,
  deleteCourse,
};