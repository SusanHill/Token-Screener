export function Sparkline({ points }: { points: number[] }) {
  const width = 120;
  const height = 32;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const path = points
    .map((point, index) => {
      const x = (index / (points.length - 1)) * width;
      const y = height - ((point - min) / Math.max(max - min, 1)) * (height - 4) - 2;
      return `${index === 0 ? "M" : "L"} ${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-8 w-28">
      <path d={path} fill="none" stroke="#2dd4bf" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
