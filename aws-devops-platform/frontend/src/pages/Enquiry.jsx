

// import coursesData from "../data/coursesData";

// function Enquiry() {
//   return (
//     <main className="form-page">
//       <div className="form-box">
//         <h1>Course Enquiry</h1>

//         <input type="text" placeholder="Full Name" />
//         <input type="email" placeholder="Email Address" />
//         <input type="text" placeholder="Phone Number" />

//         <select>
//           <option value="">Select Course</option>

//           {coursesData.map((course) => (
//             <option key={course.id} value={course.title}>
//               {course.title}
//             </option>
//           ))}
//         </select>

//         <textarea placeholder="Message"></textarea>

//         <button>Submit Enquiry</button>
//       </div>
//     </main>
//   );
// }

// export default Enquiry;

import { useState } from "react";
import coursesData from "../data/coursesData";

function Enquiry() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("Enquiry submitted successfully");

        setFormData({
          name: "",
          email: "",
          phone: "",
          course: "",
          message: "",
        });
      } else {
        alert("Failed to submit enquiry");
      }
    } catch (error) {
      alert("Backend server is not running");
    }
  };

  return (
    <main className="form-page">
      <form className="form-box" onSubmit={handleSubmit}>
        <h1>Course Enquiry</h1>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <select
          name="course"
          value={formData.course}
          onChange={handleChange}
          required
        >
          <option value="">Select Course</option>

          {coursesData.map((course) => (
            <option key={course.id} value={course.title}>
              {course.title}
            </option>
          ))}
        </select>

        <textarea
          name="message"
          placeholder="Message"
          value={formData.message}
          onChange={handleChange}
        ></textarea>

        <button type="submit">Submit Enquiry</button>
      </form>
    </main>
  );
}

export default Enquiry;