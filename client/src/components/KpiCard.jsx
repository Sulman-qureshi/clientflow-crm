export default function KpiCard({ label, value, delta, note, sparkPoints, color }) {
  return (
    <article className="card kpi">
      <div className="kpi-head">
        <span className="kpi-label">{label}</span>
        {delta && <span className="badge badge-green">{delta}</span>}
      </div>
      <div className="kpi-value">{value}</div>
      {sparkPoints && (
        <svg className="spark" viewBox="0 0 120 32" preserveAspectRatio="none" aria-hidden="true">
          <polyline
            points={sparkPoints}
            fill="none"
            stroke={color || "#2f6f6a"}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      )}
      {note && <div className="kpi-note">{note}</div>}
    </article>
  );
}
