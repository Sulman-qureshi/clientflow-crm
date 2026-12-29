import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../services/api.js";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("demo@clientflow.app");
  const [password, setPassword] = useState("demo1234");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await authApi.login(email, password);
      localStorage.setItem("clientflow_token", data.token);
      localStorage.setItem("clientflow_user", JSON.stringify(data.user));
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="brand">
          <div className="brand-mark">CF</div>
          <div>
            <div className="brand-name dark">ClientFlow</div>
            <div className="brand-sub">CRM Dashboard</div>
          </div>
        </div>
        <h1>Welcome back</h1>
        <p className="subtitle">Sign in to your ClientFlow workspace.</p>
        {error && <div className="alert">{error}</div>}
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        <button className="btn btn-primary btn-block" type="submit" disabled={loading}>
          {loading ? "Signing in…" : "Sign in"}
        </button>
        <p className="login-hint">Demo account is pre-filled after running the seed script.</p>
      </form>
    </div>
  );
}
