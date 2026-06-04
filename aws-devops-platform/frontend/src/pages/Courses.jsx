

// import CourseCard from "../components/CourseCard";
// import coursesData from "../data/coursesData";

// function Courses() {
//   return (
//     <div className="page-container">
//       <h1 className="page-title">Our Courses</h1>

//       <div className="course-grid">
//         {coursesData.map((course) => (
//           <CourseCard key={course.id} course={course} />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Courses;

import CourseCard from "../components/CourseCard";
import coursesData from "../data/coursesData";

function Courses() {
  return (
    <main className="main-container">
      <h1 className="page-title">Our AWS DevOps Courses</h1>

      <p className="course-subtitle">
        Explore industry-ready DevOps and Cloud courses with real-time projects and placement support.
      </p>

      <div className="grid-box">
        {coursesData.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </main>
  );
}

export default Courses;