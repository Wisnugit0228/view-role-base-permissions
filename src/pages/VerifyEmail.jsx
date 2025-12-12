import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function VerifyEmail() {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const emailUser = localStorage.getItem("verifyEmail");

    try {
      const res = await api.put(`/users/${emailUser}`, { otp });
      localStorage.removeItem("verifyEmail");
      navigate("/login");
    } catch (error) {
      setError(error.response?.data?.message || "Verification failed");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h3 className="mb-3">Login</h3>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Otp</label>
          <input className="form-control" value={otp} onChange={(e) => setOtp(e.target.value)} />
        </div>

        <button className="btn btn-primary w-100">Verify</button>
      </form>
    </div>
  );
}
