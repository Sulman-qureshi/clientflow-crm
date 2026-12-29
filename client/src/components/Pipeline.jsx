const STAGE_COLORS = {
  "New Lead": "#7d9bb3",
  Qualified: "#5f8a8b",
  Proposal: "#2f6f6a",
  Negotiation: "#7a5c48",
  Closing: "#4c7a57"
};

const money = (n) => "$" + Number(n || 0).toLocaleString("en-US");

export default function Pipeline({ stages }) {
  const maxDeals = Math.max(...stages.map((s) => s.deals), 1);
  const totalValue = stages.reduce((sum, s) => sum + s.value, 0);
  const totalDeals = stages.reduce((sum, s) => sum + s.deals, 0);

  return (
    <section className="card">
      <div className="card-head">
        <div>
          <h2>Sales Pipeline</h2>
          <p className="card-sub">
            {totalDeals} open deals · {money(totalValue)}
          </p>
        </div>
      </div>
      <div className="pipeline">
        {stages.map((stage) => (
          <div className="stage-row" key={stage.stage}>
            <div className="stage-name">{stage.stage}</div>
            <div className="stage-track">
              <div
                className="stage-fill"
                style={{
                  width: `${Math.round((stage.deals / maxDeals) * 100)}%`,
                  background: STAGE_COLORS[stage.stage] || "#2f6f6a"
                }}
              />
            </div>
            <div className="stage-meta">
              <b>{stage.deals}</b> · {money(stage.value)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
