

// const express = require("express");
// const router = express.Router();

// const {
//   addEnquiry,
//   getEnquiries,
//   deleteEnquiry,
// } = require("../controllers/enquiryController");

// router.post("/", addEnquiry);
// router.get("/", getEnquiries);
// router.delete("/:id", deleteEnquiry);

// module.exports = router;

const express = require("express");
const router = express.Router();

const {
  addEnquiry,
  getEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
} = require("../controllers/enquiryController");

router.post("/", addEnquiry);
router.get("/", getEnquiries);
router.put("/:id/status", updateEnquiryStatus);
router.delete("/:id", deleteEnquiry);

module.exports = router;