const express = require("express");
const router = express.Router();

const {
  addBatch,
  getBatches,
  addStudentToBatch,
  deleteBatch,
} = require("../controllers/batchController");

router.post("/", addBatch);
router.get("/", getBatches);
router.put("/:id/add-student", addStudentToBatch);
router.delete("/:id", deleteBatch);

module.exports = router;