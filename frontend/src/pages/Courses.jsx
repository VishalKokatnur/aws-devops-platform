

// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Courses() {
//   const navigate = useNavigate();

//   const [courses, setCourses] = useState([]);

//   // Default Courses
//   const defaultCourses = [
//     {
//       _id: "d1",
//       name: "AWS DevOps Master Program",
//       duration: "6 Months",
//       fees: "45000",
//       syllabus:
//         "AWS, Linux, Docker, Kubernetes, Jenkins, Terraform, CI/CD",
//     },

//     {
//       _id: "d2",
//       name: "Docker & Kubernetes",
//       duration: "4 Months",
//       fees: "30000",
//       syllabus:
//         "Docker, Kubernetes, Pods, Services, Deployments",
//     },

//     {
//       _id: "d3",
//       name: "Terraform & Jenkins",
//       duration: "3 Months",
//       fees: "25000",
//       syllabus:
//         "Terraform Infrastructure, Jenkins Pipeline, CI/CD",
//     },

//     {
//       _id: "d4",
//       name: "Linux Administration",
//       duration: "2 Months",
//       fees: "15000",
//       syllabus:
//         "Linux Commands, Shell Scripting, Users, Services",
//     },

//     {
//       _id: "d5",
//       name: "Python for DevOps",
//       duration: "3 Months",
//       fees: "20000",
//       syllabus:
//         "Python Automation, Flask, APIs, Scripting",
//     },

//     {
//       _id: "d6",
//       name: "Git & Github CI/CD",
//       duration: "1 Month",
//       fees: "10000",
//       syllabus:
//         "Git Commands, Branching, Github Actions",
//     },
//   ];

//   useEffect(() => {
//     fetch("http://localhost:5000/api/courses")
//       .then((res) => res.json())
//       .then((data) => {
//         // Added admin courses + default courses
//         setCourses([...data, ...defaultCourses]);
//       })
//       .catch((err) => {
//         console.log(err);

//         // If backend fails show default courses
//         setCourses(defaultCourses);
//       });
//   }, []);

//   return (
//     <div className="courses-page">

//       <h1 className="course-main-title">
//         Our AWS DevOps Courses
//       </h1>

//       <p className="course-main-subtitle">
//         Explore industry-ready DevOps and Cloud courses with
//         real-time projects and placement support.
//       </p>

//       <div className="course-grid">

//         {courses.map((course) => (

//           <div className="course-card" key={course._id}>

//             <h2>{course.name}</h2>

//             <p>
//               <b>Duration:</b> {course.duration}
//             </p>

//             <p>
//               <b>Fees:</b> ₹{course.fees}
//             </p>

//             <p>
//               <b>Syllabus:</b> {course.syllabus}
//             </p>

//             <button
//               className="view-details-btn"
//               onClick={() =>
//                 navigate("/course-details", {
//                   state: course,
//                 })
//               }
//             >
//               View Details
//             </button>

//           </div>
//         ))}

//       </div>
//     </div>
//   );
// }

// export default Courses;



import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Courses() {
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [durationFilter, setDurationFilter] = useState("All");

  const defaultCourses = [
    {
      _id: "d1",
      name: "AWS DevOps Master Program",
      duration: "6 Months",
      fees: "45000",
      syllabus: "AWS, Linux, Docker, Kubernetes, Jenkins, Terraform, CI/CD",
    },
    {
      _id: "d2",
      name: "Docker & Kubernetes",
      duration: "4 Months",
      fees: "30000",
      syllabus: "Docker, Kubernetes, Pods, Services, Deployments",
    },
    {
      _id: "d3",
      name: "Terraform & Jenkins",
      duration: "3 Months",
      fees: "25000",
      syllabus: "Terraform Infrastructure, Jenkins Pipeline, CI/CD",
    },
    {
      _id: "d4",
      name: "Linux Administration",
      duration: "2 Months",
      fees: "15000",
      syllabus: "Linux Commands, Shell Scripting, Users, Services",
    },
    {
      _id: "d5",
      name: "Python for DevOps",
      duration: "3 Months",
      fees: "20000",
      syllabus: "Python Automation, Flask, APIs, Scripting",
    },
    {
      _id: "d6",
      name: "Git & Github CI/CD",
      duration: "1 Month",
      fees: "10000",
      syllabus: "Git Commands, Branching, Github Actions",
    },
  ];

  useEffect(() => {
    fetch("http://localhost:5000/api/courses")
      .then((res) => res.json())
      .then((data) => {
        setCourses([...data, ...defaultCourses]);
      })
      .catch(() => {
        setCourses(defaultCourses);
      });
  }, []);

  const filteredCourses = courses.filter((course) => {
    const courseName = course.name.toLowerCase();
    const courseSyllabus = course.syllabus.toLowerCase();
    const searchText = search.toLowerCase();

    const matchesSearch =
      courseName.includes(searchText) ||
      courseSyllabus.includes(searchText);

    const matchesDuration =
      durationFilter === "All" || course.duration === durationFilter;

    return matchesSearch && matchesDuration;
  });

  return (
    <div className="courses-page">
      <h1 className="course-main-title">Our AWS DevOps Courses</h1>

      <p className="course-main-subtitle">
        Search and filter AWS DevOps courses by course name, syllabus and duration.
      </p>

      <div className="course-filter-box">
        <input
          type="text"
          placeholder="Search course or syllabus..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={durationFilter}
          onChange={(e) => setDurationFilter(e.target.value)}
        >
          <option value="All">All Durations</option>
          <option value="1 Month">1 Month</option>
          <option value="2 Months">2 Months</option>
          <option value="3 Months">3 Months</option>
          <option value="4 Months">4 Months</option>
          <option value="6 Months">6 Months</option>
        </select>
      </div>

      <div className="course-grid">
        {filteredCourses.length === 0 ? (
          <h2 className="no-course-text">No courses found</h2>
        ) : (
          filteredCourses.map((course) => (
            <div className="course-card" key={course._id}>
              <h2>{course.name}</h2>

              <p>
                <b>Duration:</b> {course.duration}
              </p>

              <p>
                <b>Fees:</b> ₹{course.fees}
              </p>

              <p>
                <b>Syllabus:</b> {course.syllabus}
              </p>

              <button
                className="view-details-btn"
                onClick={() =>
                  navigate("/course-details", {
                    state: course,
                  })
                }
              >
                View Details
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Courses;