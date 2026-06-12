function ReviewCard({ name, review }) {
  return (
    <div className="bg-white p-4 shadow rounded">
      <h3 className="font-bold">{name}</h3>

      <p>{review}</p>
    </div>
  );
}

export default ReviewCard;