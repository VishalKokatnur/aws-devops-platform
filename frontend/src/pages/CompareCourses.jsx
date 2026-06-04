// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";

// function CompareCourses() {
//   return (
//     <>
//       <Navbar />

//       <div className="min-h-screen bg-gray-100 p-10">
//         <h1 className="text-5xl font-bold text-center text-blue-700 mb-10">
//           Compare AWS DevOps Courses
//         </h1>

//         <div className="grid md:grid-cols-2 gap-10">
//           <div className="bg-white shadow-xl rounded-2xl p-8">
//             <h2 className="text-3xl font-bold text-blue-600 mb-5">
//               AWS DevOps
//             </h2>

//             <ul className="space-y-4 text-lg">
//               <li>📅 Duration: 6 Months</li>
//               <li>💰 Fees: ₹45,000</li>
//               <li>🏆 Certification Included</li>
//               <li>🧑‍🏫 Live Training</li>
//               <li>☁ AWS + Docker + Jenkins</li>
//             </ul>
//           </div>

//           <div className="bg-white shadow-xl rounded-2xl p-8">
//             <h2 className="text-3xl font-bold text-green-600 mb-5">
//               Docker & Kubernetes
//             </h2>

//             <ul className="space-y-4 text-lg">
//               <li>📅 Duration: 4 Months</li>
//               <li>💰 Fees: ₹30,000</li>
//               <li>🏆 Certification Included</li>
//               <li>🧑‍🏫 Practical Sessions</li>
//               <li>🐳 Docker + Kubernetes</li>
//             </ul>
//           </div>
//         </div>
//       </div>

//       <Footer />
//     </>
//   );
// }

// export default CompareCourses;

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function CompareCourses() {
  const navigate = useNavigate();

  const defaultCourses = [
    {
      _id: "d1",
      name: "AWS DevOps Master Program",
      duration: "6 Months",
      fees: "45000",
      syllabus: "AWS, Linux, Docker, Kubernetes, Jenkins, Terraform, CI/CD",
      certification: "AWS + DevOps Certificate",
      placement: "Yes",
    },
    {
      _id: "d2",
      name: "Docker & Kubernetes",
      duration: "4 Months",
      fees: "30000",
      syllabus: "Docker, Kubernetes, Pods, Services, Deployments",
      certification: "Docker & Kubernetes Certificate",
      placement: "Yes",
    },
    {
      _id: "d3",
      name: "Terraform & Jenkins",
      duration: "3 Months",
      fees: "25000",
      syllabus: "Terraform Infrastructure, Jenkins Pipeline, CI/CD",
      certification: "Terraform Jenkins Certificate",
      placement: "Yes",
    },
    {
      _id: "d4",
      name: "Linux Administration",
      duration: "2 Months",
      fees: "15000",
      syllabus: "Linux Commands, Shell Scripting, Users, Services",
      certification: "Linux Certificate",
      placement: "No",
    },
    {
      _id: "d5",
      name: "Python for DevOps",
      duration: "3 Months",
      fees: "20000",
      syllabus: "Python Automation, Flask, APIs, Scripting",
      certification: "Python DevOps Certificate",
      placement: "Yes",
    },
    {
      _id: "d6",
      name: "Git & Github CI/CD",
      duration: "1 Month",
      fees: "10000",
      syllabus: "Git Commands, Branching, Github Actions",
      certification: "GitHub CI/CD Certificate",
      placement: "No",
    },
  ];

  const [courses, setCourses] = useState([]);
  const [courseOne, setCourseOne] = useState("");
  const [courseTwo, setCourseTwo] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/courses")
      .then((res) => res.json())
      .then((data) => {
        const adminCourses = data.map((course) => ({
          ...course,
          certification: course.certification || "Course Certificate",
          placement: course.placement || "Yes",
        }));

        setCourses([...adminCourses, ...defaultCourses]);
      })
      .catch(() => {
        setCourses(defaultCourses);
      });
  }, []);

  const selectedOne = courses.find((course) => course._id === courseOne);
  const selectedTwo = courses.find((course) => course._id === courseTwo);

  return (
    <div className="compare-page">
      <h1 className="compare-title">Compare Courses</h1>

      <p className="compare-subtitle">
        Compare course fees, duration, syllabus, certification and placement support.
      </p>

      <div className="compare-select-box">
        <select value={courseOne} onChange={(e) => setCourseOne(e.target.value)}>
          <option value="">Select First Course</option>
          {courses.map((course) => (
            <option key={course._id} value={course._id}>
              {course.name}
            </option>
          ))}
        </select>

        <select value={courseTwo} onChange={(e) => setCourseTwo(e.target.value)}>
          <option value="">Select Second Course</option>
          {courses.map((course) => (
            <option key={course._id} value={course._id}>
              {course.name}
            </option>
          ))}
        </select>
      </div>

      {selectedOne && selectedTwo && (
        <div className="compare-table-box">
          <table className="compare-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>{selectedOne.name}</th>
                <th>{selectedTwo.name}</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Duration</td>
                <td>{selectedOne.duration}</td>
                <td>{selectedTwo.duration}</td>
              </tr>

              <tr>
                <td>Fees</td>
                <td>₹{selectedOne.fees}</td>
                <td>₹{selectedTwo.fees}</td>
              </tr>

              <tr>
                <td>Syllabus</td>
                <td>{selectedOne.syllabus}</td>
                <td>{selectedTwo.syllabus}</td>
              </tr>

              <tr>
                <td>Certification</td>
                <td>{selectedOne.certification}</td>
                <td>{selectedTwo.certification}</td>
              </tr>

              <tr>
                <td>Placement Support</td>
                <td>{selectedOne.placement}</td>
                <td>{selectedTwo.placement}</td>
              </tr>

              <tr>
                <td>Action</td>
                <td>
                  <button
                    className="compare-enroll-btn"
                    onClick={() => navigate("/enquiry")}
                  >
                    Enroll Now
                  </button>
                </td>
                <td>
                  <button
                    className="compare-enroll-btn"
                    onClick={() => navigate("/enquiry")}
                  >
                    Enroll Now
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default CompareCourses;