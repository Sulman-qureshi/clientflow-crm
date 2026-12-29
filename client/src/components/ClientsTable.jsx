const STATUS_BADGE = {
  Active: "badge-green",
  Lead: "badge-accent",
  "At Risk": "badge-red",
  Inactive: "badge-slate"
};

const money = (n) => "$" + Number(n || 0).toLocaleString("en-US");
const initials = (name) =>
  name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

export default function ClientsTable({ clients, total, status, onStatusChange }) {
  const filters = ["all", "Active", "Lead", "At Risk"];
  return (
    <section className="card">
      <div className="card-head">
        <div>
          <h2>Recent Clients</h2>
          <p className="card-sub">
            Showing {clients.length} of {total} clients
          </p>
        </div>
        <div className="filter-chips">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={`chip${status === f ? " active" : ""}`}
              onClick={() => onStatusChange(f)}
            >
              {f === "all" ? "All" : f}
            </button>
          ))}
        </div>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Client</th>
              <th>Company</th>
              <th>Status</th>
              <th>Deal Value</th>
              <th>Last Contact</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client._id}>
                <td>
                  <div className="client-cell">
                    <div className="avatar">{initials(client.name)}</div>
                    <div>
                      <div className="client-name">{client.name}</div>
                      <div className="client-email">{client.email}</div>
                    </div>
                  </div>
                </td>
                <td>{client.company}</td>
                <td>
                  <span className={`badge ${STATUS_BADGE[client.status] || "badge-slate"}`}>
                    {client.status}
                  </span>
                </td>
                <td className="money">{money(client.dealValue)}</td>
                <td className="muted">
                  {client.lastContactAt
                    ? new Date(client.lastContactAt).toLocaleDateString()
                    : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {clients.length === 0 && (
          <div className="empty-state">No clients match your search or filter.</div>
        )}
      </div>
    </section>
  );
}
