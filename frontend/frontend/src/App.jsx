// // import { Routes, Route } from "react-router-dom";

// // import Navbar from "./components/Navbar";
// // import Footer from "./components/Footer";

// // import Home from "./pages/Home";
// // import Courses from "./pages/Courses";
// // import CourseDetails from "./pages/CourseDetails";
// // import Placements from "./pages/Placements";
// // import Reviews from "./pages/Reviews";
// // import Enquiry from "./pages/Enquiry";
// // import Login from "./pages/Login";
// // import Register from "./pages/Register";

// // function App() {
// //   return (
// //     <>
// //       <Navbar />

// //       <Routes>
// //         <Route path="/" element={<Home />} />
// //         <Route path="/courses" element={<Courses />} />
// //         <Route path="/course-details/:id" element={<CourseDetails />} />
// //         <Route path="/placements" element={<Placements />} />
// //         <Route path="/reviews" element={<Reviews />} />
// //         <Route path="/enquiry" element={<Enquiry />} />
// //         <Route path="/login" element={<Login />} />
// //         <Route path="/register" element={<Register />} />
// //       </Routes>

// //       <Footer />
// //     </>
// //   );
// // }

// // export default App;



// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import CourseDetails from "./pages/CourseDetails";
// import Home from "./pages/Home";
// import Courses from "./pages/Courses";
// import Placements from "./pages/Placements";
// import Reviews from "./pages/Reviews";
// import Enquiry from "./pages/Enquiry";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import AdminDashboard from "./pages/AdminDashboard";
// import CompareCourses from "./pages/CompareCourses";
// import Analytics from "./pages/Analytics";
// function App() {
//   return (
//     <>
//       <Navbar />

//       <main className="page-content">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/courses" element={<Courses />} />
//           <Route path="/placements" element={<Placements />} />
//           <Route path="/reviews" element={<Reviews />} />
//           <Route path="/enquiry" element={<Enquiry />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="/admin" element={<AdminDashboard />} />
//           <Route path="/course-details" element={<CourseDetails />} />
//           <Route path="/compare" element={<CompareCourses />} />
//           <Route path="/analytics" element={<Analytics />} />
//         </Routes>
//       </main>

//       <Footer />
//     </>
//   );
// }

// export default App;

import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import CompareCourses from "./pages/CompareCourses";
import Enquiry from "./pages/Enquiry";
import Reviews from "./pages/Reviews";
import Placements from "./pages/Placements";
import Analytics from "./pages/Analytics";
import AdminDashboard from "./pages/AdminDashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BatchManagement from "./pages/BatchManagement";


function App() {
  const user = JSON.parse(localStorage.getItem("user"));

  const AdminRoute = ({ children }) => {
    if (user && user.role === "admin") {
      return children;
    }

    return <Navigate to="/login" />;
  };

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/course-details" element={<CourseDetails />} />
        <Route path="/compare" element={<CompareCourses />} />
        <Route path="/enquiry" element={<Enquiry />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/placements" element={<Placements />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/batches" element={<BatchManagement />} />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;