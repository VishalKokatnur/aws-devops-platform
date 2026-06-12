

// import { useState } from "react";
// import coursesData from "../data/coursesData";

// function Enquiry() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     course: "",
//     message: "",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await fetch("http://localhost:5000/api/enquiries", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       });

//       if (res.ok) {
//         alert("Enquiry submitted successfully");

//         setFormData({
//           name: "",
//           email: "",
//           phone: "",
//           course: "",
//           message: "",
//         });
//       } else {
//         alert("Failed to submit enquiry");
//       }
//     } catch (error) {
//       alert("Backend server is not running");
//     }
//   };

//   return (
//     <main className="form-page">
//       <form className="form-box" onSubmit={handleSubmit}>
//         <h1>Course Enquiry</h1>

//         <input
//           type="text"
//           name="name"
//           placeholder="Full Name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//         />

//         <input
//           type="email"
//           name="email"
//           placeholder="Email Address"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />

//         <input
//           type="text"
//           name="phone"
//           placeholder="Phone Number"
//           value={formData.phone}
//           onChange={handleChange}
//           required
//         />

//         <select
//           name="course"
//           value={formData.course}
//           onChange={handleChange}
//           required
//         >
//           <option value="">Select Course</option>

//           {coursesData.map((course) => (
//             <option key={course.id} value={course.title}>
//               {course.title}
//             </option>
//           ))}
//         </select>

//         <textarea
//           name="message"
//           placeholder="Message"
//           value={formData.message}
//           onChange={handleChange}
//         ></textarea>

//         <button type="submit">Submit Enquiry</button>
//       </form>
//     </main>
//   );
// }

// export default Enquiry;

import { useEffect, useState } from "react";

function Enquiry() {
  const [courses, setCourses] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });

  const defaultCourses = [
    { _id: "d1", name: "AWS DevOps Master Program" },
    { _id: "d2", name: "Docker & Kubernetes" },
    { _id: "d3", name: "Terraform & Jenkins" },
    { _id: "d4", name: "Linux Administration" },
    { _id: "d5", name: "Python for DevOps" },
    { _id: "d6", name: "Git & Github CI/CD" },
  ];

  useEffect(() => {
    fetch("http://localhost:5000/api/courses")
      .then((res) => res.json())
      .then((data) => {
        const adminCourses = data.map((course) => ({
          _id: course._id,
          name: course.name,
        }));

        setCourses([...adminCourses, ...defaultCourses]);
      })
      .catch(() => {
        setCourses(defaultCourses);
      });
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/enquiries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    alert("Enquiry submitted successfully");

    setForm({
      name: "",
      email: "",
      phone: "",
      course: "",
      message: "",
    });
  };

  return (
    <div className="enquiry-page">
      <div className="enquiry-box">
        <h1>Course Enquiry</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Enter Phone"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <select
            name="course"
            value={form.course}
            onChange={handleChange}
            required
          >
            <option value="">Select Course</option>

            {courses.map((course) => (
              <option key={course._id} value={course.name}>
                {course.name}
              </option>
            ))}
          </select>

          <textarea
            name="message"
            placeholder="Enter Message"
            value={form.message}
            onChange={handleChange}
          />

          <button type="submit">Submit Enquiry</button>
        </form>
      </div>
    </div>
  );
}

export default Enquiry;