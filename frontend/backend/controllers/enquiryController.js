

// // const Enquiry = require("../models/Enquiry");

// // const addEnquiry = async (req, res) => {
// //   try {
// //     const { name, email, phone, course, message } = req.body;

// //     const enquiry = await Enquiry.create({
// //       name,
// //       email,
// //       phone,
// //       course,
// //       message,
// //     });

// //     res.status(201).json(enquiry);
// //   } catch (error) {
// //     res.status(500).json({ message: "Failed to add enquiry" });
// //   }
// // };

// // const getEnquiries = async (req, res) => {
// //   try {
// //     const enquiries = await Enquiry.find().sort({ createdAt: -1 });
// //     res.status(200).json(enquiries);
// //   } catch (error) {
// //     res.status(500).json({ message: "Failed to get enquiries" });
// //   }
// // };

// // const deleteEnquiry = async (req, res) => {
// //   try {
// //     const enquiry = await Enquiry.findById(req.params.id);

// //     if (!enquiry) {
// //       return res.status(404).json({ message: "Enquiry not found" });
// //     }

// //     await Enquiry.findByIdAndDelete(req.params.id);

// //     res.status(200).json({ message: "Enquiry deleted successfully" });
// //   } catch (error) {
// //     res.status(500).json({ message: "Failed to delete enquiry" });
// //   }
// // };

// // module.exports = {
// //   addEnquiry,
// //   getEnquiries,
// //   deleteEnquiry,
// // };

// const Enquiry = require("../models/Enquiry");

// const addEnquiry = async (req, res) => {
//   try {
//     const { name, email, phone, course, message } = req.body;

//     const enquiry = await Enquiry.create({
//       name,
//       email,
//       phone,
//       course,
//       message,
//       status: "New Lead",
//     });

//     res.status(201).json(enquiry);
//   } catch (error) {
//     res.status(500).json({ message: "Failed to add enquiry" });
//   }
// };

// const getEnquiries = async (req, res) => {
//   try {
//     const enquiries = await Enquiry.find().sort({ createdAt: -1 });
//     res.status(200).json(enquiries);
//   } catch (error) {
//     res.status(500).json({ message: "Failed to get enquiries" });
//   }
// };

// const updateEnquiryStatus = async (req, res) => {
//   try {
//     const { status } = req.body;

//     const enquiry = await Enquiry.findByIdAndUpdate(
//       req.params.id,
//       { status },
//       { new: true }
//     );

//     if (!enquiry) {
//       return res.status(404).json({ message: "Enquiry not found" });
//     }

//     res.status(200).json(enquiry);
//   } catch (error) {
//     res.status(500).json({ message: "Failed to update status" });
//   }
// };

// const deleteEnquiry = async (req, res) => {
//   try {
//     const enquiry = await Enquiry.findById(req.params.id);

//     if (!enquiry) {
//       return res.status(404).json({ message: "Enquiry not found" });
//     }

//     await Enquiry.findByIdAndDelete(req.params.id);

//     res.status(200).json({ message: "Enquiry deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: "Failed to delete enquiry" });
//   }
// };

// module.exports = {
//   addEnquiry,
//   getEnquiries,
//   updateEnquiryStatus,
//   deleteEnquiry,
// };


const Enquiry = require("../models/Enquiry");
const sendEmail = require("../utils/sendEmail");

const addEnquiry = async (req, res) => {
  try {
    const { name, email, phone, course, message } = req.body;

    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      course,
      message,
      status: "New Lead",
    });

    // Student email
    sendEmail({
      to: email,
      subject: "Course Enquiry Received",
      html: `
        <h2>Hello ${name}</h2>
        <p>Thank you for your enquiry.</p>
        <p>You enquired for: <b>${course}</b></p>
        <p>Our team will contact you soon.</p>
      `,
    });

    // Admin email
    sendEmail({
      to: process.env.ADMIN_EMAIL,
      subject: "New Student Enquiry",
      html: `
        <h2>New Enquiry</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Course:</b> ${course}</p>
        <p><b>Message:</b> ${message}</p>
      `,
    });

    res.status(201).json({
      message: "Enquiry saved successfully",
      enquiry,
    });
  } catch (error) {
    console.log("Enquiry error:", error.message);
    res.status(500).json({ message: "Failed to add enquiry" });
  }
};

const getEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    res.status(200).json(enquiries);
  } catch (error) {
    res.status(500).json({ message: "Failed to get enquiries" });
  }
};

const updateEnquiryStatus = async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.status(200).json(enquiry);
  } catch (error) {
    res.status(500).json({ message: "Failed to update status" });
  }
};

const deleteEnquiry = async (req, res) => {
  try {
    await Enquiry.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Enquiry deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete enquiry" });
  }
};

module.exports = {
  addEnquiry,
  getEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
};