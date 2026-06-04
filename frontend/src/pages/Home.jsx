

// import CourseCard from "../components/CourseCard";
// import coursesData from "../data/coursesData";

// function Home() {
//   return (
//     <div className="page-container">
//       <section className="hero-section">
//         <h1>AWS DevOps Training Platform</h1>
//         <p>
//           Learn AWS, Docker, Kubernetes, Jenkins and DevOps tools with hands-on projects.
//         </p>
//       </section>

//       <h2 className="section-title">Popular Courses</h2>

//       <div className="course-grid">
//         {coursesData.map((course) => (
//           <CourseCard key={course.id} course={course} />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Home;

import CourseCard from "../components/CourseCard";
import coursesData from "../data/coursesData";

function Home() {
  const popularCourses = coursesData.slice(0, 2);

  return (
    <main className="home-page">
      <section className="hero-section">
        <h1>AWS DevOps Training Platform</h1>
        <p>
          Learn AWS, Docker, Kubernetes, Jenkins and DevOps tools with hands-on projects.
        </p>
      </section>

      <h2>Popular Courses</h2>

      <div className="course-section">
        {popularCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </main>
  );
}

export default Home;