// import { useLocation, useNavigate } from "react-router-dom";

// function CourseDetails() {
//   const { state: course } = useLocation();
//   const navigate = useNavigate();

//   if (!course) {
//     return (
//       <div className="details-page">
//         <h2>No Course Selected</h2>
//       </div>
//     );
//   }

//   return (
//     <div className="details-page">
//       <div className="details-container">

//         <div className="details-left">
//           <h1>{course.name}</h1>

//           <p className="details-desc">
//             Master real-time DevOps tools with practical projects,
//             cloud deployment, CI/CD pipelines, automation, and
//             placement-oriented training.
//           </p>

//           <div className="details-info">
//             <div className="info-box">
//               <h3>Duration</h3>
//               <p>{course.duration}</p>
//             </div>

//             <div className="info-box">
//               <h3>Fees</h3>
//               <p>₹{course.fees}</p>
//             </div>

//             <div className="info-box">
//               <h3>Mode</h3>
//               <p>Online + Offline</p>
//             </div>

//             <div className="info-box">
//               <h3>Projects</h3>
//               <p>Live Projects</p>
//             </div>
//           </div>

//           <div className="syllabus-section">
//             <h2>Course Syllabus</h2>

//             <ul>
//               <li>Linux Administration</li>
//               <li>AWS Cloud Services</li>
//               <li>Docker Containers</li>
//               <li>Kubernetes Cluster</li>
//               <li>Terraform Infrastructure</li>
//               <li>Jenkins CI/CD Pipeline</li>
//               <li>Git & GitHub</li>
//               <li>Monitoring & Deployment</li>
//             </ul>
//           </div>

//           <div className="details-buttons">
//             <button
//               className="enroll-btn"
//               onClick={() => navigate("/enquiry")}
//             >
//               Enroll Now
//             </button>

//             <button
//               className="back-btn"
//               onClick={() => navigate("/courses")}
//             >
//               Back To Courses
//             </button>
//           </div>
//         </div>

//         <div className="details-right">
//           <div className="highlight-card">
//             <h2>Why Choose This Course?</h2>

//             <div className="highlight-item">
//               ✅ Real-Time Projects
//             </div>

//             <div className="highlight-item">
//               ✅ Placement Assistance
//             </div>

//             <div className="highlight-item">
//               ✅ Interview Preparation
//             </div>

//             <div className="highlight-item">
//               ✅ Industry Mentors
//             </div>

//             <div className="highlight-item">
//               ✅ Certification Support
//             </div>

//             <div className="highlight-item">
//               ✅ Resume Building
//             </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default CourseDetails;

import { useLocation, useNavigate } from "react-router-dom";

function CourseDetails() {
  const { state: course } = useLocation();

  const navigate = useNavigate();

  if (!course) {
    return <h2>No Course Selected</h2>;
  }

  return (
    <div className="details-page">

      <div className="details-container">

        <div className="details-left">

          <h1>{course.name}</h1>

          <p className="details-desc">
            Learn industry-ready DevOps tools with
            real-time projects and placement support.
          </p>

          <div className="details-info">

            <div className="info-box">
              <h3>Duration</h3>
              <p>{course.duration}</p>
            </div>

            <div className="info-box">
              <h3>Fees</h3>
              <p>₹{course.fees}</p>
            </div>

            <div className="info-box">
              <h3>Mode</h3>
              <p>Online + Offline</p>
            </div>

            <div className="info-box">
              <h3>Projects</h3>
              <p>Live Projects</p>
            </div>

          </div>

          <div className="syllabus-section">

            <h2>Course Syllabus</h2>

            <ul>
              <li>{course.syllabus}</li>
              <li>Real-Time Projects</li>
              <li>Interview Preparation</li>
              <li>Resume Building</li>
              <li>Placement Support</li>
            </ul>

          </div>

          <div className="details-buttons">

            <button
              className="enroll-btn"
              onClick={() => navigate("/enquiry")}
            >
              Enroll Now
            </button>

            <button
              className="back-btn"
              onClick={() => navigate("/courses")}
            >
              Back To Courses
            </button>

          </div>

        </div>

        <div className="details-right">

          <div className="highlight-card">

            <h2>Why Choose This Course?</h2>

            <div className="highlight-item">
              ✅ Live Classes
            </div>

            <div className="highlight-item">
              ✅ Real-Time Projects
            </div>

            <div className="highlight-item">
              ✅ Placement Support
            </div>

            <div className="highlight-item">
              ✅ Interview Questions
            </div>

            <div className="highlight-item">
              ✅ Certification Guidance
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default CourseDetails;