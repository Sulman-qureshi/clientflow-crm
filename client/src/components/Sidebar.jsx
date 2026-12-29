import { NavLink, useNavigate } from "react-router-dom";

const LINKS = [
  { to: "/", label: "Dashboard", icon: "▦" },
  { to: "/clients", label: "Clients", icon: "◉" },
  { to: "/pipeline", label: "Pipeline", icon: "⬢" },
  { to: "/tasks", label: "Tasks", icon: "✓" },
  { to: "/reports", label: "Reports", icon: "▤" },
  { to: "/settings", label: "Settings", icon: "⚙" }
];

export default function Sidebar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("clientflow_user") || "{}");

  function logout() {
    localStorage.removeItem("clientflow_token");
    localStorage.removeItem("clientflow_user");
    navigate("/login");
  }

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">CF</div>
        <div>
          <div className="brand-name">ClientFlow</div>
          <div className="brand-sub">CRM Dashboard</div>
        </div>
      </div>
      <nav className="nav">
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
          >
            <span className="nav-ico">{link.icon}</span> {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="side-user">
        <div className="avatar">{(user.name || "U").slice(0, 1)}</div>
        <div className="side-user-meta">
          <div className="side-user-name">{user.name || "Demo User"}</div>
          <button type="button" className="link-btn" onClick={logout}>
            Sign out
          </button>
        </div>
      </div>
    </aside>
  );
}
