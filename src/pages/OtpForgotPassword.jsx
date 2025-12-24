import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Card } from "react-bootstrap";

export default function VerifyOtp() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setLoading(true);
      await api.post("/reset-password", { email });
      localStorage.setItem("verifyEmail", email);
      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Kode opt berhasil dikirim ke email anda",
      });
      navigate("/validate-otp-forgot-password");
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
            <h4 className="text-center mb-4">Forgot Password</h4>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label>Email</label>
                <input className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading} />
              </div>

              <button className="btn btn-primary w-100" disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" />
                    Processing...
                  </>
                ) : (
                  "Send"
                )}
              </button>
            </form>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
