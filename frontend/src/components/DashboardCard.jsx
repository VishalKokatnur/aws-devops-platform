function DashboardCard({ title, value, color }) {
  return (
    <div className="dashboard-card">
      <h3>{title}</h3>
      <p style={{ color: color }}>{value}</p>
    </div>
  );
}
<div className="admin-actions">
  <Link to="/admin/courses" className="admin-btn">
    Manage Courses
  </Link>
</div>
export default DashboardCard;