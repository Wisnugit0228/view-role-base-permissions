import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/Login", { email, password });
      localStorage.setItem("accessToken", res.data.data.accessToken);
      // SET HEADER AGAR SEMUA REQUEST OTOMATIS PAKAI TOKEN
      api.defaults.headers.common["Authorization"] = `Bearer ${res.data.data.accessToken}`;

      const me = await api.get("/myusers");

      const roles = me.data.data.roles.map((r) => r.name);

      if (roles.includes("super admin")) {
        navigate("/dashboard-superadmin");
      } else if (roles.includes("user")) {
        navigate("/dashboard");
      }
    } catch (error) {
      setError(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h3 className="mb-3">Login</h3>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Email</label>
          <input className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div className="mb-3">
          <label>Password</label>
          <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

        <button className="btn btn-primary w-100">Login</button>
        <a href="/register" className="btn btn-secondary w-100 mt-2">
          Register
        </a>
      </form>
    </div>
  );
}
