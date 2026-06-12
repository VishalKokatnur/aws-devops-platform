function PlacementCard({ company, packageAmount }) {
  return (
    <div className="bg-white shadow p-5 rounded">
      <h2>{company}</h2>

      <p>Package: {packageAmount}</p>
    </div>
  );
}

export default PlacementCard;