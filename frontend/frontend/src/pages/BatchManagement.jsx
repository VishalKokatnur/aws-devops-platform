import { useEffect, useState } from "react";

function BatchManagement() {
  const [batches, setBatches] = useState([]);
  const [courses, setCourses] = useState([]);

  const [batchForm, setBatchForm] = useState({
    batchName: "",
    courseName: "",
    trainerName: "",
    startDate: "",
    timing: "",
  });

  const [studentForm, setStudentForm] = useState({
    batchId: "",
    studentName: "",
    email: "",
    phone: "",
  });

  const defaultCourses = [
    "AWS DevOps Master Program",
    "Docker & Kubernetes",
    "Terraform & Jenkins",
    "Linux Administration",
    "Python for DevOps",
    "Git & Github CI/CD",
  ];

  const BATCH_API = "http://localhost:5000/api/batches";
  const COURSE_API = "http://localhost:5000/api/courses";

  const fetchBatches = async () => {
    const res = await fetch(BATCH_API);
    const data = await res.json();
    setBatches(data);
  };

  const fetchCourses = async () => {
    try {
      const res = await fetch(COURSE_API);
      const data = await res.json();

      const adminCourseNames = data.map((course) => course.name);
      setCourses([...adminCourseNames, ...defaultCourses]);
    } catch {
      setCourses(defaultCourses);
    }
  };

  useEffect(() => {
    fetchBatches();
    fetchCourses();
  }, []);

  const handleBatchChange = (e) => {
    setBatchForm({
      ...batchForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleStudentChange = (e) => {
    setStudentForm({
      ...studentForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddBatch = async (e) => {
    e.preventDefault();

    await fetch(BATCH_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(batchForm),
    });

    alert("Batch added successfully");

    setBatchForm({
      batchName: "",
      courseName: "",
      trainerName: "",
      startDate: "",
      timing: "",
    });

    fetchBatches();
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();

    await fetch(`${BATCH_API}/${studentForm.batchId}/add-student`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        studentName: studentForm.studentName,
        email: studentForm.email,
        phone: studentForm.phone,
      }),
    });

    alert("Student added to batch");

    setStudentForm({
      batchId: "",
      studentName: "",
      email: "",
      phone: "",
    });

    fetchBatches();
  };

  const handleDeleteBatch = async (id) => {
    await fetch(`${BATCH_API}/${id}`, {
      method: "DELETE",
    });

    fetchBatches();
  };

  return (
    <div className="batch-page">
      <h1>Batch & Student Management</h1>

      <p>
        Create batches, assign trainers and add students into course batches.
      </p>

      <div className="batch-layout">
        <div className="batch-box">
          <h2>Add New Batch</h2>

          <form onSubmit={handleAddBatch} className="batch-form">
            <input
              type="text"
              name="batchName"
              placeholder="Batch Name"
              value={batchForm.batchName}
              onChange={handleBatchChange}
              required
            />

            <select
              name="courseName"
              value={batchForm.courseName}
              onChange={handleBatchChange}
              required
            >
              <option value="">Select Course</option>

              {courses.map((course, index) => (
                <option key={index} value={course}>
                  {course}
                </option>
              ))}
            </select>

            <input
              type="text"
              name="trainerName"
              placeholder="Trainer Name"
              value={batchForm.trainerName}
              onChange={handleBatchChange}
              required
            />

            <input
              type="date"
              name="startDate"
              value={batchForm.startDate}
              onChange={handleBatchChange}
              required
            />

            <input
              type="text"
              name="timing"
              placeholder="Timing ex: 7 PM - 8 PM"
              value={batchForm.timing}
              onChange={handleBatchChange}
              required
            />

            <button type="submit">Add Batch</button>
          </form>
        </div>

        <div className="batch-box">
          <h2>Add Student To Batch</h2>

          <form onSubmit={handleAddStudent} className="batch-form">
            <select
              name="batchId"
              value={studentForm.batchId}
              onChange={handleStudentChange}
              required
            >
              <option value="">Select Batch</option>

              {batches.map((batch) => (
                <option key={batch._id} value={batch._id}>
                  {batch.batchName} - {batch.courseName}
                </option>
              ))}
            </select>

            <input
              type="text"
              name="studentName"
              placeholder="Student Name"
              value={studentForm.studentName}
              onChange={handleStudentChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Student Email"
              value={studentForm.email}
              onChange={handleStudentChange}
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Student Phone"
              value={studentForm.phone}
              onChange={handleStudentChange}
              required
            />

            <button type="submit">Add Student</button>
          </form>
        </div>
      </div>

      <div className="batch-list">
        <h2>All Batches</h2>

        {batches.length === 0 ? (
          <p>No batches found</p>
        ) : (
          batches.map((batch) => (
            <div className="batch-card" key={batch._id}>
              <div className="batch-card-header">
                <h3>{batch.batchName}</h3>

                <button
                  className="delete-btn"
                  onClick={() => handleDeleteBatch(batch._id)}
                >
                  Delete
                </button>
              </div>

              <p>
                <b>Course:</b> {batch.courseName}
              </p>

              <p>
                <b>Trainer:</b> {batch.trainerName}
              </p>

              <p>
                <b>Start Date:</b> {batch.startDate}
              </p>

              <p>
                <b>Timing:</b> {batch.timing}
              </p>

              <h4>Students</h4>

              {batch.students.length === 0 ? (
                <p>No students added</p>
              ) : (
                <table className="student-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                    </tr>
                  </thead>

                  <tbody>
                    {batch.students.map((student, index) => (
                      <tr key={index}>
                        <td>{student.studentName}</td>
                        <td>{student.email}</td>
                        <td>{student.phone}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default BatchManagement;