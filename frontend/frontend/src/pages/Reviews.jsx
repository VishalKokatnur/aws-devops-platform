

// function Reviews() {
//   return (
//     <main className="main-container">
//       <h1 className="page-title">Student Reviews</h1>

//       <div className="grid-box">
//         <div className="card">
//           <h2>Rahul Patil</h2>
//           <p className="stars">★★★★★</p>
//           <p>Best AWS DevOps training with practical projects.</p>
//         </div>

//         <div className="card">
//           <h2>Sneha Kulkarni</h2>
//           <p className="stars">★★★★★</p>
//           <p>Good trainers, placement support, and real-time labs.</p>
//         </div>

//         <div className="card">
//           <h2>Amit Sharma</h2>
//           <p className="stars">★★★★★</p>
//           <p>Learned Docker, Kubernetes, Jenkins and AWS clearly.</p>
//         </div>
//       </div>
//     </main>
//   );
// }

// export default Reviews;
function Reviews() {
  const reviews = [
    {
      name: "Rahul Sharma",
      course: "AWS DevOps Master Program",
      rating: "⭐⭐⭐⭐⭐",
      message:
        "Very good training. I learned AWS, Docker, Jenkins and Kubernetes with practical projects.",
    },
    {
      name: "Priya Patil",
      course: "Docker & Kubernetes",
      rating: "⭐⭐⭐⭐⭐",
      message:
        "Course explanation was clear and placement support was helpful.",
    },
    {
      name: "Amit Kumar",
      course: "Terraform & Jenkins",
      rating: "⭐⭐⭐⭐",
      message:
        "Best institute for DevOps training. Real-time project helped me understand CI/CD.",
    },
  ];

  return (
    <div className="reviews-page">
      <h1>Student Reviews</h1>
      <p>What our students say about our AWS DevOps training.</p>

      <div className="reviews-grid">
        {reviews.map((review, index) => (
          <div className="review-card" key={index}>
            <h2>{review.name}</h2>
            <h4>{review.course}</h4>
            <p className="stars">{review.rating}</p>
            <p>{review.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reviews;