

// import { Link } from "react-router-dom";

// function CourseCard({ course }) {
//   return (
//     <div className="course-card">
//       <div>
//         <h2>{course.title}</h2>

//         <p>{course.description}</p>

//         <p>
//           <b>Duration:</b> {course.duration}
//         </p>

//         <p>
//           <b>Fees:</b> {course.fees}
//         </p>
//       </div>

//       <Link to={`/course-details/${course.id}`} className="view-btn">
//         View Details
//       </Link>
//     </div>
//   );
// }

// export default CourseCard;

import { Link } from "react-router-dom";

function CourseCard({ course }) {
  return (
    <div className="course-card">
      <h2>{course.title}</h2>

      <p>{course.description}</p>

      <p>
        <b>Duration:</b> {course.duration}
      </p>

      <p>
        <b>Fees:</b> {course.fees}
      </p>

      <Link to={`/course-details/${course.id}`} className="view-btn">
        View Details
      </Link>
    </div>
  );
}

export default CourseCard;