import { useCallback, useEffect, useState } from "react";
import KpiCard from "../components/KpiCard.jsx";
import RevenueChart from "../components/RevenueChart.jsx";
import ClientsTable from "../components/ClientsTable.jsx";
import Pipeline from "../components/Pipeline.jsx";
import TaskList from "../components/TaskList.jsx";
import { clientsApi, dealsApi, statsApi, tasksApi } from "../services/api.js";

const money = (n) => "$" + Number(n || 0).toLocaleString("en-US");

export default function Dashboard() {
  const [overview, setOverview] = useState(null);
  const [series, setSeries] = useState([]);
  const [months, setMonths] = useState(12);
  const [clients, setClients] = useState([]);
  const [clientTotal, setClientTotal] = useState(0);
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [pipeline, setPipeline] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  const loadClients = useCallback(async () => {
    const { data } = await clientsApi.list({
      search,
      status: status === "all" ? "" : status,
      limit: 8
    });
    setClients(data.clients);
    setClientTotal(data.total);
  }, [search, status]);

  useEffect(() => {
    (async () => {
      try {
        const [statsRes, pipelineRes, tasksRes] = await Promise.all([
          statsApi.overview(),
          dealsApi.pipeline(),
          tasksApi.list()
        ]);
        setOverview(statsRes.data);
        setPipeline(pipelineRes.data.pipeline);
        setTasks(tasksRes.data.tasks);
      } catch (err) {
        setError("Could not load dashboard data. Is the API server running?");
      }
    })();
  }, []);

  useEffect(() => {
    statsApi.revenue(months).then(({ data }) => setSeries(data.series)).catch(() => {});
  }, [months]);

  useEffect(() => {
    const timer = setTimeout(() => loadClients().catch(() => {}), 250);
    return () => clearTimeout(timer);
  }, [loadClients]);

  async function toggleTask(id) {
    const { data } = await tasksApi.toggle(id);
    setTasks((prev) => prev.map((t) => (t._id === id ? data : t)));
  }

  return (
    <>
      <header className="topbar">
        <div>
          <h1>Dashboard</h1>
          <p className="subtitle">Your client pipeline at a glance.</p>
        </div>
        <div className="search-box">
          <span className="search-ico">⌕</span>
          <input
            type="text"
            placeholder="Search clients, companies…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </header>

      {error && <div className="alert">{error}</div>}

      <section className="kpi-grid">
        <KpiCard label="Total Revenue" value={money(overview?.totalRevenue)} note="From won deals" />
        <KpiCard label="Active Clients" value={overview?.activeClients ?? "—"} note={`${overview?.totalClients ?? 0} total clients`} />
        <KpiCard label="Open Deals" value={overview?.openDeals ?? "—"} note={`Pipeline value ${money(overview?.pipelineValue)}`} />
        <KpiCard label="Conversion Rate" value={`${overview?.conversionRate ?? 0}%`} note="Won vs. open deals" />
      </section>

      <div className="content-grid">
        <div className="col-main">
          <RevenueChart series={series} months={months} onRangeChange={setMonths} />
          <ClientsTable
            clients={clients}
            total={clientTotal}
            status={status}
            onStatusChange={setStatus}
          />
        </div>
        <div className="col-side">
          <Pipeline stages={pipeline} />
          <TaskList tasks={tasks} onToggle={toggleTask} />
        </div>
      </div>
    </>
  );
}
