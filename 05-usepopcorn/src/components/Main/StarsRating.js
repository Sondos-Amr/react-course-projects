export default function StarsRating({ maxRate = 5 }) {
  return (
    <div>
      <div>
        {Array.from({ length: maxRate }, (_, i) => (
          <span>S{i + 1}</span>
        ))}
      </div>
      <p>10</p>
    </div>
  );
}
