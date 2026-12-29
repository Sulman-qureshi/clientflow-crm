export default function TaskList({ tasks, onToggle }) {
  const done = tasks.filter((t) => t.status === "done").length;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  return (
    <section className="card">
      <div className="card-head">
        <div>
          <h2>Today's Tasks</h2>
          <p className="card-sub">
            {done} of {tasks.length} completed
          </p>
        </div>
        <span className="badge badge-accent">{pct}%</span>
      </div>
      <div className="progress progress-lg">
        <div className="progress-bar" style={{ width: `${pct}%` }} />
      </div>
      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task._id} className={`task-item${task.status === "done" ? " done" : ""}`}>
            <input
              type="checkbox"
              checked={task.status === "done"}
              onChange={() => onToggle(task._id)}
              aria-label={`Mark "${task.title}" done`}
            />
            <div>
              <div className="task-title">{task.title}</div>
              <div className="task-meta">
                <span className={`prio prio-${task.priority}`}>{task.priority}</span>
                <span>{task.client ? task.client.company : "Internal"}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
