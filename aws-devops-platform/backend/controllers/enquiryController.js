// const Enquiry = require("../models/Enquiry");

// const createEnquiry = async (req, res) => {
//   try {
//     const { name, email, phone, course, message } = req.body;

//     if (!name || !email || !phone || !course || !message) {
//       return res.status(400).json({
//         success: false,
//         message: "All fields are required",
//       });
//     }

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

const Enquiry = require("../models/Enquiry");

const addEnquiry = async (req, res) => {
  try {
    const { name, email, phone, course, message } = req.body;

    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      course,
      message,
    });

    res.status(201).json({
      message: "Enquiry submitted successfully",
      enquiry,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to submit enquiry",
      error: error.message,
    });
  }
};

const getEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    res.status(200).json(enquiries);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch enquiries",
      error: error.message,
    });
  }
};

module.exports = {
  addEnquiry,
  getEnquiries,
};