// import { useEffect, useState } from "react";

// function AdminCourses() {
//   const [courses, setCourses] = useState([]);

//   const [formData, setFormData] = useState({
//     title: "",
//     duration: "",
//     fees: "",
//     description: "",
//     syllabus: "",
//   });

//   const [editId, setEditId] = useState(null);

//   useEffect(() => {
//     fetchCourses();
//   }, []);

//   const fetchCourses = async () => {
//     const res = await fetch("http://localhost:5000/api/courses");
//     const data = await res.json();
//     setCourses(data);
//   };

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const resetForm = () => {
//     setFormData({
//       title: "",
//       duration: "",
//       fees: "",
//       description: "",
//       syllabus: "",
//     });
//     setEditId(null);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const courseData = {
//       ...formData,
//       syllabus: formData.syllabus.split(",").map((item) => item.trim()),
//     };

//     const url = editId
//       ? `http://localhost:5000/api/courses/${editId}`
//       : "http://localhost:5000/api/courses";

//     const method = editId ? "PUT" : "POST";

//     const res = await fetch(url, {
//       method,
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(courseData),
//     });

//     const data = await res.json();
//     alert(data.message);

//     resetForm();
//     fetchCourses();
//   };

//   const handleEdit = (course) => {
//     setEditId(course._id);

//     setFormData({
//       title: course.title,
//       duration: course.duration,
//       fees: course.fees,
//       description: course.description,
//       syllabus: course.syllabus.join(", "),
//     });
//   };

//   const handleDelete = async (id) => {
//     const confirmDelete = window.confirm("Are you sure you want to delete this course?");

//     if (!confirmDelete) return;

//     const res = await fetch(`http://localhost:5000/api/courses/${id}`, {
//       method: "DELETE",
//     });

//     const data = await res.json();
//     alert(data.message);

//     fetchCourses();
//   };

//   return (
//     <main className="main-container">
//       <h1 className="page-title">Course Management</h1>

//       <form className="form-box course-form" onSubmit={handleSubmit}>
//         <h1>{editId ? "Edit Course" : "Add Course"}</h1>

//         <input
//           type="text"
//           name="title"
//           placeholder="Course Title"
//           value={formData.title}
//           onChange={handleChange}
//           required
//         />

//         <input
//           type="text"
//           name="duration"
//           placeholder="Duration"
//           value={formData.duration}
//           onChange={handleChange}
//           required
//         />

//         <input
//           type="text"
//           name="fees"
//           placeholder="Fees"
//           value={formData.fees}
//           onChange={handleChange}
//           required
//         />

//         <textarea
//           name="description"
//           placeholder="Description"
//           value={formData.description}
//           onChange={handleChange}
//           required
//         ></textarea>

//         <textarea
//           name="syllabus"
//           placeholder="Syllabus topics separated by comma"
//           value={formData.syllabus}
//           onChange={handleChange}
//         ></textarea>

//         <button type="submit">
//           {editId ? "Update Course" : "Add Course"}
//         </button>

//         {editId && (
//           <button type="button" className="cancel-btn" onClick={resetForm}>
//             Cancel Edit
//           </button>
//         )}
//       </form>

//       <h2 className="admin-heading">All Courses</h2>

//       <div className="table-box">
//         <table>
//           <thead>
//             <tr>
//               <th>Title</th>
//               <th>Duration</th>
//               <th>Fees</th>
//               <th>Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {courses.length === 0 ? (
//               <tr>
//                 <td colSpan="4">No courses found</td>
//               </tr>
//             ) : (
//               courses.map((course) => (
//                 <tr key={course._id}>
//                   <td>{course.title}</td>
//                   <td>{course.duration}</td>
//                   <td>{course.fees}</td>
//                   <td>
//                     <button className="edit-btn" onClick={() => handleEdit(course)}>
//                       Edit
//                     </button>

//                     <button className="delete-btn" onClick={() => handleDelete(course._id)}>
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </main>
//   );
// }

// export default AdminCourses;
function AdminCourses() {
  return (
    <main className="main-container">
      <h1 className="page-title">Course Management</h1>

      <div className="card">
        <h2>Add / Edit / Delete Courses</h2>
        <p>Course Management page is working.</p>
      </div>
    </main>
  );
}

export default AdminCourses;