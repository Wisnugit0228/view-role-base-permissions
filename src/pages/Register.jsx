import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { Card } from "react-bootstrap";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      const res = await api.post("/register", { email, password });
      localStorage.setItem("verifyEmail", email);
      navigate("/validate-email", {
        state: {
          success: "Kode opt berhasil dikirim ke email anda",
        },
      });
    } catch (error) {
      setError(error.response?.data?.message || "Register failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light px-3">
      <div className="col-12 col-sm-10 col-md-6 col-lg-4 col-xl-3">
        <Card className="shadow-lg rounded-4">
          <Card.Body className="p-4">
            <h4 className="text-center mb-4">Register</h4>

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

              <div className="mb-3">
                <label>Confirm Password</label>
                <input type="password" className="form-control" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
              </div>

              <button className="btn btn-primary w-100" disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Processing...
                  </>
                ) : (
                  "Register"
                )}
              </button>
              <a href="/login" className="btn btn-link w-100 mt-2">
                Login
              </a>
            </form>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
