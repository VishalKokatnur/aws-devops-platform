function DashboardCard({ title, value, color }) {
  return (
    <div className="dashboard-card">
      <h3>{title}</h3>
      <p style={{ color: color }}>{value}</p>
    </div>
  );
}

export default DashboardCard;