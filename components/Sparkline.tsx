"use client";

export default function Sparkline({
  points,
  unit,
  color = "var(--amber)",
}: {
  points: { date: string; value: number }[];
  unit: string;
  color?: string;
}) {
  if (points.length < 2) {
    return (
      <p className="text-[12px] text-ink-faint py-4">
        Adaugă cel puțin două măsurători ca să vezi evoluția.
      </p>
    );
  }

  const w = 480;
  const h = 90;
  const pad = 10;

  const values = points.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const coords = points.map((p, i) => {
    const x = pad + (i / (points.length - 1)) * (w - pad * 2);
    const y = h - pad - ((p.value - min) / range) * (h - pad * 2);
    return { x, y, ...p };
  });

  const path = coords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(" ");

  const last = coords[coords.length - 1];

  return (
    <div>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-auto"
        role="img"
        aria-label={`Evoluție: de la ${min}${unit} la ${max}${unit}`}
      >
        <path
          d={path}
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {coords.map((c) => (
          <circle key={c.date + c.value} cx={c.x} cy={c.y} r="2" fill={color} />
        ))}
        <circle cx={last.x} cy={last.y} r="3.5" fill={color} />
      </svg>
      <div className="flex justify-between text-[11px] text-ink-faint mt-1">
        <span>
          {min}
          {unit}
        </span>
        <span>
          {max}
          {unit}
        </span>
      </div>
    </div>
  );
}
