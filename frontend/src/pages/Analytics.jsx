// import { useEffect, useState } from "react";

// function Analytics() {
//   const [courses, setCourses] = useState([]);
//   const [enquiries, setEnquiries] = useState([]);

//   useEffect(() => {
//     fetch("http://localhost:5000/api/courses")
//       .then((res) => res.json())
//       .then((data) => setCourses(data));

//     fetch("http://localhost:5000/api/enquiries")
//       .then((res) => res.json())
//       .then((data) => setEnquiries(data));
//   }, []);

//   const joinedLeads = enquiries.filter(
//     (enquiry) => enquiry.status === "Joined"
//   ).length;

//   const interestedLeads = enquiries.filter(
//     (enquiry) => enquiry.status === "Interested"
//   ).length;

//   const rejectedLeads = enquiries.filter(
//     (enquiry) => enquiry.status === "Rejected"
//   ).length;

//   return (
//     <div className="analytics-page">
//       <h1>Analytics Dashboard</h1>
//       <p>View course demand, enquiries and lead conversion status.</p>

//       <div className="analytics-grid">
//         <div className="analytics-card">
//           <h2>{courses.length}</h2>
//           <p>Total Courses</p>
//         </div>

//         <div className="analytics-card">
//           <h2>{enquiries.length}</h2>
//           <p>Total Enquiries</p>
//         </div>

//         <div className="analytics-card">
//           <h2>{joinedLeads}</h2>
//           <p>Joined Students</p>
//         </div>

//         <div className="analytics-card">
//           <h2>{interestedLeads}</h2>
//           <p>Interested Leads</p>
//         </div>

//         <div className="analytics-card">
//           <h2>{rejectedLeads}</h2>
//           <p>Rejected Leads</p>
//         </div>
//       </div>

//       <div className="analytics-box">
//         <h2>Course-wise Enquiries</h2>

//         {courses.map((course) => {
//           const count = enquiries.filter(
//             (enquiry) => enquiry.course === course.name
//           ).length;

//           return (
//             <div className="analytics-row" key={course._id}>
//               <span>{course.name}</span>
//               <b>{count} enquiries</b>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// export default Analytics;

import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function Analytics() {
  const [courses, setCourses] = useState([]);
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/courses")
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch((err) => console.log(err));

    fetch("http://localhost:5000/api/enquiries")
      .then((res) => res.json())
      .then((data) => setEnquiries(data))
      .catch((err) => console.log(err));
  }, []);

  const totalEnquiries = enquiries.length;

  const joinedLeads = enquiries.filter(
    (enquiry) => enquiry.status === "Joined"
  ).length;

  const interestedLeads = enquiries.filter(
    (enquiry) => enquiry.status === "Interested"
  ).length;

  const contactedLeads = enquiries.filter(
    (enquiry) => enquiry.status === "Contacted"
  ).length;

  const rejectedLeads = enquiries.filter(
    (enquiry) => enquiry.status === "Rejected"
  ).length;

  const newLeads = enquiries.filter(
    (enquiry) => enquiry.status === "New Lead" || !enquiry.status
  ).length;

  const courseNames = courses.map((course) => course.name);

  const courseDemandCounts = courseNames.map((courseName) => {
    return enquiries.filter((enquiry) => enquiry.course === courseName).length;
  });

  const leadStatusData = {
    labels: ["New Lead", "Contacted", "Interested", "Joined", "Rejected"],
    datasets: [
      {
        label: "Lead Status",
        data: [
          newLeads,
          contactedLeads,
          interestedLeads,
          joinedLeads,
          rejectedLeads,
        ],
        backgroundColor: [
          "#2563eb",
          "#9333ea",
          "#f59e0b",
          "#16a34a",
          "#dc2626",
        ],
      },
    ],
  };

  const courseDemandData = {
    labels: courseNames,
    datasets: [
      {
        label: "Course-wise Enquiries",
        data: courseDemandCounts,
        backgroundColor: "#2563eb",
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  return (
    <div className="analytics-page">
      <h1>Analytics Dashboard</h1>

      <p>
        View course demand, enquiries, lead status and conversion analytics.
      </p>

      <div className="analytics-grid">
        <div className="analytics-card">
          <h2>{courses.length}</h2>
          <p>Total Courses</p>
        </div>

        <div className="analytics-card">
          <h2>{totalEnquiries}</h2>
          <p>Total Enquiries</p>
        </div>

        <div className="analytics-card">
          <h2>{newLeads}</h2>
          <p>New Leads</p>
        </div>

        <div className="analytics-card">
          <h2>{interestedLeads}</h2>
          <p>Interested Leads</p>
        </div>

        <div className="analytics-card">
          <h2>{joinedLeads}</h2>
          <p>Joined Students</p>
        </div>

        <div className="analytics-card">
          <h2>{rejectedLeads}</h2>
          <p>Rejected Leads</p>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-box">
          <h2>Lead Status Report</h2>
          <Pie data={leadStatusData} options={chartOptions} />
        </div>

        <div className="chart-box">
          <h2>Course-wise Demand</h2>
          <Bar data={courseDemandData} options={chartOptions} />
        </div>
      </div>

      <div className="analytics-box">
        <h2>Course-wise Enquiry Report</h2>

        {courses.length === 0 ? (
          <p>No courses found</p>
        ) : (
          courses.map((course) => {
            const count = enquiries.filter(
              (enquiry) => enquiry.course === course.name
            ).length;

            return (
              <div className="analytics-row" key={course._id}>
                <span>{course.name}</span>
                <b>{count} enquiries</b>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default Analytics;