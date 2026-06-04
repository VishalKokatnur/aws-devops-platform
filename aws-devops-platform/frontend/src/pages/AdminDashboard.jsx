// import { useEffect, useState } from "react";
// import coursesData from "../data/coursesData";

// function AdminDashboard() {
//   const [enquiries, setEnquiries] = useState([]);

//   useEffect(() => {
//     fetchEnquiries();
//   }, []);

//   const fetchEnquiries = async () => {
//     try {
//       const res = await fetch("http://localhost:5000/api/enquiries");
//       const data = await res.json();
//       setEnquiries(data);
//     } catch (error) {
//       console.log("Error fetching enquiries", error);
//     }
//   };

//   return (
//     <main className="main-container">
//       <h1 className="page-title">Admin Dashboard</h1>

//       <div className="grid-box">
//         <div className="card">
//           <h2>Total Enquiries</h2>
//           <p>{enquiries.length}</p>
//         </div>

//         <div className="card">
//           <h2>Total Courses</h2>
//           <p>{coursesData.length}</p>
//         </div>

//         <div className="card">
//           <h2>Platform Status</h2>
//           <p>Active</p>
//         </div>
//       </div>

//       <h2 className="admin-heading">Student Enquiries / Leads</h2>

//       <div className="table-box">
//         <table>
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Phone</th>
//               <th>Course</th>
//               <th>Message</th>
//             </tr>
//           </thead>

//           <tbody>
//             {enquiries.length === 0 ? (
//               <tr>
//                 <td colSpan="5">No enquiries found</td>
//               </tr>
//             ) : (
//               enquiries.map((item) => (
//                 <tr key={item._id}>
//                   <td>{item.name}</td>
//                   <td>{item.email}</td>
//                   <td>{item.phone}</td>
//                   <td>{item.course}</td>
//                   <td>{item.message}</td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </main>
//   );
// }

// export default AdminDashboard;

import { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";
import coursesData from "../data/coursesData";

function AdminDashboard() {
  const [enquiries, setEnquiries] = useState([]);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchEnquiries();
    fetchStudents();
  }, []);

  const fetchEnquiries = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/enquiries");
      const data = await res.json();
      setEnquiries(data);
    } catch (error) {
      console.log("Error fetching enquiries", error);
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/users");
      const data = await res.json();
      setStudents(data);
    } catch (error) {
      console.log("Error fetching students", error);
    }
  };

  return (
    <main className="admin-page">
      <h1 className="page-title">Admin Dashboard</h1>

      <div className="dashboard-grid">
        <DashboardCard title="Total Courses" value={coursesData.length} color="#2563eb" />
        <DashboardCard title="Total Enquiries" value={enquiries.length} color="#16a34a" />
        <DashboardCard title="Total Students" value={students.length} color="#9333ea" />
        <DashboardCard title="Conversion Rate" value="35%" color="#ea580c" />
      </div>

      <section className="admin-section">
        <h2>Recent Enquiries</h2>

        <div className="admin-table-box">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Phone</th>
              </tr>
            </thead>

            <tbody>
              {enquiries.length === 0 ? (
                <tr>
                  <td colSpan="4">No enquiries found</td>
                </tr>
              ) : (
                enquiries.slice(0, 5).map((item) => (
                  <tr key={item._id}>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.course}</td>
                    <td>{item.phone}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default AdminDashboard;