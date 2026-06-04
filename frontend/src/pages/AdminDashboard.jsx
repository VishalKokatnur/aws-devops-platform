

// import { useEffect, useState } from "react";

// function AdminDashboard() {
//   const [courses, setCourses] = useState([]);
//   const [enquiries, setEnquiries] = useState([]);

//   const [form, setForm] = useState({
//     name: "",
//     duration: "",
//     fees: "",
//     syllabus: "",
//   });

//   const [editId, setEditId] = useState(null);

//   const COURSE_API = "http://localhost:5000/api/courses";
//   const ENQUIRY_API = "http://localhost:5000/api/enquiries";

//   const fetchCourses = async () => {
//     const res = await fetch(COURSE_API);
//     const data = await res.json();
//     setCourses(data);
//   };

//   const fetchEnquiries = async () => {
//     const res = await fetch(ENQUIRY_API);
//     const data = await res.json();
//     setEnquiries(data);
//   };

//   useEffect(() => {
//     fetchCourses();
//     fetchEnquiries();
//   }, []);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (editId) {
//       await fetch(`${COURSE_API}/${editId}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });
//       setEditId(null);
//     } else {
//       await fetch(COURSE_API, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });
//     }

//     setForm({
//       name: "",
//       duration: "",
//       fees: "",
//       syllabus: "",
//     });

//     fetchCourses();
//   };

//   const handleEdit = (course) => {
//     setForm({
//       name: course.name,
//       duration: course.duration,
//       fees: course.fees,
//       syllabus: course.syllabus,
//     });

//     setEditId(course._id);
//   };

//   const handleDeleteCourse = async (id) => {
//     await fetch(`${COURSE_API}/${id}`, {
//       method: "DELETE",
//     });

//     fetchCourses();
//   };

//   const handleDeleteEnquiry = async (id) => {
//     await fetch(`${ENQUIRY_API}/${id}`, {
//       method: "DELETE",
//     });

//     fetchEnquiries();
//   };

//   return (
//     <div className="admin-page">
//       <h1>Admin Dashboard</h1>
//       <p>Manage courses, syllabus, fees and student enquiries.</p>

//       <div className="admin-stats">
//         <div className="stat-card">
//           <h2>{courses.length}</h2>
//           <p>Total Courses</p>
//         </div>

//         <div className="stat-card">
//           <h2>{enquiries.length}</h2>
//           <p>Total Enquiries</p>
//         </div>

//         <div className="stat-card">
//           <h2>12</h2>
//           <p>Total Reviews</p>
//         </div>
//       </div>

//       <div className="admin-box">
//         <h2>{editId ? "Edit Course" : "Add Course"}</h2>

//         <form onSubmit={handleSubmit} className="admin-form">
//           <input
//             type="text"
//             name="name"
//             placeholder="Course Name"
//             value={form.name}
//             onChange={handleChange}
//           />

//           <input
//             type="text"
//             name="duration"
//             placeholder="Duration"
//             value={form.duration}
//             onChange={handleChange}
//           />

//           <input
//             type="text"
//             name="fees"
//             placeholder="Fees"
//             value={form.fees}
//             onChange={handleChange}
//           />

//           <textarea
//             name="syllabus"
//             placeholder="Course Syllabus"
//             value={form.syllabus}
//             onChange={handleChange}
//           />

//           <button type="submit">
//             {editId ? "Update Course" : "Add Course"}
//           </button>
//         </form>
//       </div>

//       <div className="admin-box">
//         <h2>Course Management</h2>

//         {courses.map((course) => (
//           <div className="course-row" key={course._id}>
//             <h3>{course.name}</h3>
//             <p><b>Duration:</b> {course.duration}</p>
//             <p><b>Fees:</b> {course.fees}</p>
//             <p><b>Syllabus:</b> {course.syllabus}</p>

//             <div className="admin-actions">
//               <button onClick={() => handleEdit(course)}>Edit</button>
//               <button
//                 className="delete-btn"
//                 onClick={() => handleDeleteCourse(course._id)}
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="admin-box">
//         <h2>Student Enquiries</h2>

//         {enquiries.length === 0 ? (
//           <p>No enquiries found</p>
//         ) : (
//           <div className="enquiry-table-wrapper">
//             <table className="enquiry-table">
//               <thead>
//                 <tr>
//                   <th>Name</th>
//                   <th>Email</th>
//                   <th>Phone</th>
//                   <th>Course</th>
//                   <th>Message</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {enquiries.map((enquiry) => (
//                   <tr key={enquiry._id}>
//                     <td>{enquiry.name}</td>
//                     <td>{enquiry.email}</td>
//                     <td>{enquiry.phone}</td>
//                     <td>{enquiry.course}</td>
//                     <td>{enquiry.message}</td>
//                     <td>
//                       <button
//                         className="delete-btn"
//                         onClick={() => handleDeleteEnquiry(enquiry._id)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default AdminDashboard;

import { useEffect, useState } from "react";

function AdminDashboard() {
  const [courses, setCourses] = useState([]);
  const [enquiries, setEnquiries] = useState([]);

  const [form, setForm] = useState({
    name: "",
    duration: "",
    fees: "",
    syllabus: "",
  });

  const [editId, setEditId] = useState(null);

  const COURSE_API = "http://localhost:5000/api/courses";
  const ENQUIRY_API = "http://localhost:5000/api/enquiries";

  const fetchCourses = async () => {
    const res = await fetch(COURSE_API);
    const data = await res.json();
    setCourses(data);
  };

  const fetchEnquiries = async () => {
    const res = await fetch(ENQUIRY_API);
    const data = await res.json();
    setEnquiries(data);
  };

  useEffect(() => {
    fetchCourses();
    fetchEnquiries();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.duration || !form.fees || !form.syllabus) {
      alert("Please fill all course fields");
      return;
    }

    if (editId) {
      await fetch(`${COURSE_API}/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      setEditId(null);
    } else {
      await fetch(COURSE_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
    }

    setForm({
      name: "",
      duration: "",
      fees: "",
      syllabus: "",
    });

    fetchCourses();
  };

  const handleEdit = (course) => {
    setForm({
      name: course.name,
      duration: course.duration,
      fees: course.fees,
      syllabus: course.syllabus,
    });

    setEditId(course._id);
  };

  const handleDeleteCourse = async (id) => {
    await fetch(`${COURSE_API}/${id}`, {
      method: "DELETE",
    });

    fetchCourses();
  };

  const handleDeleteEnquiry = async (id) => {
    await fetch(`${ENQUIRY_API}/${id}`, {
      method: "DELETE",
    });

    fetchEnquiries();
  };

  const handleStatusChange = async (id, status) => {
    await fetch(`${ENQUIRY_API}/${id}/status`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    });

    fetchEnquiries();
  };

  return (
    <div className="admin-page">
      <h1>Admin Dashboard</h1>

      <p>
        Manage courses, syllabus, fees, student enquiries and lead status.
      </p>

      <div className="admin-stats">
        <div className="stat-card">
          <h2>{courses.length}</h2>
          <p>Total Courses</p>
        </div>

        <div className="stat-card">
          <h2>{enquiries.length}</h2>
          <p>Total Enquiries</p>
        </div>

        <div className="stat-card">
          <h2>
            {
              enquiries.filter(
                (enquiry) => enquiry.status === "Joined"
              ).length
            }
          </h2>
          <p>Joined Leads</p>
        </div>
      </div>

      <div className="admin-box">
        <h2>{editId ? "Edit Course" : "Add Course"}</h2>

        <form onSubmit={handleSubmit} className="admin-form">
          <input
            type="text"
            name="name"
            placeholder="Course Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="duration"
            placeholder="Duration"
            value={form.duration}
            onChange={handleChange}
          />

          <input
            type="text"
            name="fees"
            placeholder="Fees"
            value={form.fees}
            onChange={handleChange}
          />

          <textarea
            name="syllabus"
            placeholder="Course Syllabus"
            value={form.syllabus}
            onChange={handleChange}
          />

          <button type="submit">
            {editId ? "Update Course" : "Add Course"}
          </button>
        </form>
      </div>

      <div className="admin-box">
        <h2>Course Management</h2>

        {courses.length === 0 ? (
          <p>No courses found</p>
        ) : (
          courses.map((course) => (
            <div className="course-row" key={course._id}>
              <h3>{course.name}</h3>

              <p>
                <b>Duration:</b> {course.duration}
              </p>

              <p>
                <b>Fees:</b> ₹{course.fees}
              </p>

              <p>
                <b>Syllabus:</b> {course.syllabus}
              </p>

              <div className="admin-actions">
                <button onClick={() => handleEdit(course)}>
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDeleteCourse(course._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="admin-box">
        <h2>Student Enquiries / Lead Tracking</h2>

        {enquiries.length === 0 ? (
          <p>No enquiries found</p>
        ) : (
          <div className="enquiry-table-wrapper">
            <table className="enquiry-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Course</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {enquiries.map((enquiry) => (
                  <tr key={enquiry._id}>
                    <td>{enquiry.name}</td>
                    <td>{enquiry.email}</td>
                    <td>{enquiry.phone}</td>
                    <td>{enquiry.course}</td>
                    <td>{enquiry.message}</td>

                    <td>
                      <select
                        className="status-select"
                        value={enquiry.status || "New Lead"}
                        onChange={(e) =>
                          handleStatusChange(
                            enquiry._id,
                            e.target.value
                          )
                        }
                      >
                        <option value="New Lead">New Lead</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Interested">Interested</option>
                        <option value="Joined">Joined</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>

                    <td>
                      <button
                        className="delete-btn"
                        onClick={() =>
                          handleDeleteEnquiry(enquiry._id)
                        }
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;