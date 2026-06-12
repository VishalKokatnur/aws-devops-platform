
// import Footer from "../components/Footer";

// function Reviews() {
//   return (
//     <>
//       <Navbar />

//       <main className="main-container">
//         <h1 className="page-title">Student Reviews</h1>

//         <div className="grid-box">
//           <div className="card">
//             <h2>Rahul Patil</h2>
//             <p className="stars">★★★★★</p>
//             <p>Best AWS DevOps training with practical projects.</p>
//           </div>

//           <div className="card">
//             <h2>Sneha Kulkarni</h2>
//             <p className="stars">★★★★★</p>
//             <p>Good trainers, placement support, and real-time labs.</p>
//           </div>

//           <div className="card">
//             <h2>Amit Sharma</h2>
//             <p className="stars">★★★★★</p>
//             <p>Learned Docker, Kubernetes, Jenkins and AWS clearly.</p>
//           </div>
//         </div>
//       </main>

//       <Footer />
//     </>
//   );
// }

// export default Reviews;


function Reviews() {
  return (
    <main className="main-container">
      <h1 className="page-title">Student Reviews</h1>

      <div className="grid-box">
        <div className="card">
          <h2>Rahul Patil</h2>
          <p className="stars">★★★★★</p>
          <p>Best AWS DevOps training with practical projects.</p>
        </div>

        <div className="card">
          <h2>Sneha Kulkarni</h2>
          <p className="stars">★★★★★</p>
          <p>Good trainers, placement support, and real-time labs.</p>
        </div>

        <div className="card">
          <h2>Amit Sharma</h2>
          <p className="stars">★★★★★</p>
          <p>Learned Docker, Kubernetes, Jenkins and AWS clearly.</p>
        </div>
      </div>
    </main>
  );
}

export default Reviews;