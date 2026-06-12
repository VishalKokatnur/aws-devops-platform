const Course = require("../models/Course");

const getCourses = async (req, res) => {
  const courses = await Course.find().sort({ createdAt: -1 });
  res.json(courses);
};

const addCourse = async (req, res) => {
  const course = await Course.create(req.body);
  res.status(201).json(course);
};

const updateCourse = async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(course);
};

const deleteCourse = async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({ message: "Course deleted successfully" });
};

module.exports = {
  getCourses,
  addCourse,
  updateCourse,
  deleteCourse,
};