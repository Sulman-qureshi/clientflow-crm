export default function RevenueChart({ series, months, onRangeChange }) {
  const W = 720;
  const H = 240;
  const padL = 38;
  const padR = 10;
  const padT = 14;
  const padB = 28;
  const max = Math.max(...series.map((s) => s.revenue), 1) * 1.15;
  const x = (i) => padL + (i * (W - padL - padR)) / Math.max(series.length - 1, 1);
  const y = (v) => padT + (1 - v / max) * (H - padT - padB);
  const line = series
    .map((s, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(s.revenue).toFixed(1)}`)
    .join(" ");
  const area = `${line} L${x(series.length - 1).toFixed(1)},${y(0)} L${x(0).toFixed(1)},${y(0)} Z`;

  return (
    <section className="card">
      <div className="card-head">
        <div>
          <h2>Revenue Overview</h2>
          <p className="card-sub">Won-deal revenue by month</p>
        </div>
        <div className="segmented">
          {[12, 6, 3].map((range) => (
            <button
              key={range}
              type="button"
              className={`seg${months === range ? " active" : ""}`}
              onClick={() => onRangeChange(range)}
            >
              {range}M
            </button>
          ))}
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Revenue chart">
        
        {[0, 0.25, 0.5, 0.75, 1].map((f) => (
          <g key={f}>
            <line x1={padL} y1={y(max * f)} x2={W - padR} y2={y(max * f)} stroke="#e9e1d2" />
            <text x={padL - 8} y={y(max * f) + 4} textAnchor="end" fontSize="10.5" fill="#8a8378">
              ${Math.round((max * f) / 1000)}k
            </text>
          </g>
        ))}
        <path d={area} fill="#2f6f6a" fill-opacity="0.12" />
        <path d={line} fill="none" stroke="#2f6f6a" strokeWidth="2.8" strokeLinecap="round" />
        {series.map((s, i) => (
          <g key={`${s.label}-${i}`}>
            <circle cx={x(i)} cy={y(s.revenue)} r="3.2" fill="#fffdf8" stroke="#2f6f6a" strokeWidth="2" />
            <text x={x(i)} y={H - 8} textAnchor="middle" fontSize="10.5" fill="#8a8378">
              {s.label}
            </text>
          </g>
        ))}
      </svg>
    </section>
  );
}
