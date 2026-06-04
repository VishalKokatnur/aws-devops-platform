// import { useParams, Link } from "react-router-dom";
// import coursesData from "../data/coursesData";

// function CourseDetails() {
//   const { id } = useParams();

//   const course = coursesData.find((c) => c.id === Number(id));

//   if (!course) {
//     return (
//       <main className="main-container">
//         <h1 className="page-title">Course Not Found</h1>
//       </main>
//     );
//   }

//   return (
//     <main className="main-container">
//       <div className="details-card">

//         <div className="course-top">
//           <h2>{course.title}</h2>

//           <div className="course-badge">
//             Best Seller
//           </div>
//         </div>

//         <p>{course.description}</p>

//         <h3>Course Duration</h3>
//         <p>{course.duration}</p>

//         <h3>Course Fees</h3>
//         <p>{course.fees}</p>

//         <h3>Course Syllabus</h3>

//         <ul>
//           {course.syllabus.map((item, index) => (
//             <li key={index}>{item}</li>
//           ))}
//         </ul>

//         <Link to="/enquiry" className="view-btn">
//           Enroll Now
//         </Link>

//       </div>
//     </main>
//   );
// }

// export default CourseDetails;

import { useState } from "react";
import { Link } from "react-router-dom";
import coursesData from "../data/coursesData";

function CourseDetails() {
  const [selectedCourse, setSelectedCourse] = useState(coursesData[0]);

  const handleCourseChange = (e) => {
    const course = coursesData.find(
      (item) => item.id === Number(e.target.value)
    );

    setSelectedCourse(course);
  };

  return (
    <main className="main-container">
      <div className="details-card">

        <div className="course-top">
          <h2>{selectedCourse.title}</h2>

          <div className="course-badge">
            Best Seller
          </div>
        </div>

        {/* COURSE DROPDOWN */}

        <div className="course-select-box">
          <label>Select Course</label>

          <select
            value={selectedCourse.id}
            onChange={handleCourseChange}
          >
            {coursesData.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
        </div>

        <p>{selectedCourse.description}</p>

        <h3>Course Duration</h3>
        <p>{selectedCourse.duration}</p>

        <h3>Course Fees</h3>
        <p>{selectedCourse.fees}</p>

        <h3>Course Syllabus</h3>

        <ul>
          {selectedCourse.syllabus.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <Link to="/enquiry" className="view-btn">
          Enroll Now
        </Link>

      </div>
    </main>
  );
}

export default CourseDetails;