

import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        AWS DevOps Platform
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/placements">Placements</Link>
        <Link to="/reviews">Reviews</Link>
        <Link to="/enquiry">Enquiry</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/compare">Compare</Link>
        <Link to="/analytics">Analytics</Link>
        <Link to="/batches">Batches</Link>
      </div>
    </nav>
  );
}

export default Navbar;