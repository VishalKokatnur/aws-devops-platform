const Batch = require("../models/Batch");

const addBatch = async (req, res) => {
  try {
    const batch = await Batch.create(req.body);
    res.status(201).json(batch);
  } catch (error) {
    res.status(500).json({ message: "Failed to add batch" });
  }
};

const getBatches = async (req, res) => {
  try {
    const batches = await Batch.find().sort({ createdAt: -1 });
    res.status(200).json(batches);
  } catch (error) {
    res.status(500).json({ message: "Failed to get batches" });
  }
};

const addStudentToBatch = async (req, res) => {
  try {
    const { studentName, email, phone } = req.body;

    const batch = await Batch.findById(req.params.id);

    if (!batch) {
      return res.status(404).json({ message: "Batch not found" });
    }

    batch.students.push({
      studentName,
      email,
      phone,
    });

    await batch.save();

    res.status(200).json(batch);
  } catch (error) {
    res.status(500).json({ message: "Failed to add student" });
  }
};

const deleteBatch = async (req, res) => {
  try {
    await Batch.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Batch deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete batch" });
  }
};

module.exports = {
  addBatch,
  getBatches,
  addStudentToBatch,
  deleteBatch,
};