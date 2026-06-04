

// function Placements() {
//   return (
//     <main className="main-container">
//       <h1 className="page-title">Placements</h1>

//       <div className="grid-box">
//         <div className="card">
//           <h2>Akash Jadhav</h2>
//           <p>Placed as DevOps Engineer</p>
//           <p><b>Package:</b> 5.5 LPA</p>
//         </div>

//         <div className="card">
//           <h2>Sneha Kulkarni</h2>
//           <p>Placed as Cloud Engineer</p>
//           <p><b>Package:</b> 6 LPA</p>
//         </div>

//         <div className="card">
//           <h2>Rahul Patil</h2>
//           <p>Placed as AWS Engineer</p>
//           <p><b>Package:</b> 7 LPA</p>
//         </div>
//       </div>
//     </main>
//   );
// }

// export default Placements;

function Placements() {
  const placements = [
    {
      name: "Rahul Sharma",
      role: "DevOps Engineer",
      company: "TCS",
      package: "4.5 LPA",
    },
    {
      name: "Priya Patil",
      role: "Cloud Support Engineer",
      company: "Infosys",
      package: "4.2 LPA",
    },
    {
      name: "Amit Kumar",
      role: "AWS Cloud Engineer",
      company: "Wipro",
      package: "5 LPA",
    },
    {
      name: "Sneha R",
      role: "Linux Administrator",
      company: "Capgemini",
      package: "3.8 LPA",
    },
  ];

  return (
    <div className="placements-page">
      <h1>Placement Success</h1>
      <p>Our students placed in top IT companies.</p>

      <div className="placements-grid">
        {placements.map((student, index) => (
          <div className="placement-card" key={index}>
            <h2>{student.name}</h2>
            <p><b>Role:</b> {student.role}</p>
            <p><b>Company:</b> {student.company}</p>
            <p><b>Package:</b> {student.package}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Placements;