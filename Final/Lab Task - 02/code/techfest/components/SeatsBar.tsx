export default function SeatsBar({
  booked,
  seats,
}: {
  booked: number;
  seats: number;
}) {
  const percent = Math.min(100, Math.round((booked / seats) * 100));
  const isFull = booked >= seats;
  const isAlmostFull = !isFull && percent >= 80;
  const left = seats - booked;

  const fillColor = isFull
    ? "bg-red-500"
    : isAlmostFull
      ? "bg-amber-400"
      : "bg-blue-600";

  const leftColor = isFull ? "text-red-600" : "text-zinc-900";

  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between text-xs font-bold">
        <span className={leftColor}>
          {isFull ? "Full" : `${left} ${left === 1 ? "seat" : "seats"} left`}
        </span>
        <span className="text-zinc-500">
          {booked}/{seats}
        </span>
      </div>
      <div className="h-4 w-full overflow-hidden rounded-full border-2 border-zinc-900 bg-white">
        {/* The only inline style in the project: width comes from data */}
        <div
          className={`h-full border-r-2 border-zinc-900 ${fillColor}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
