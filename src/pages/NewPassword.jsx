import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Card } from "react-bootstrap";

export default function NewPassword() {
  const [confirmpw, setconfirmpw] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmpw) {
      setError("Passwords do not match");
      return;
    }
    const accessToken = localStorage.getItem("accessToken");

    try {
      const res = await api.put(`/reset-password`, { accessToken, password });
      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Password berhasil diubah",
      });
      localStorage.clear();
      navigate("/login");
      setLoading(true);
    } catch (error) {
      setError(error.response?.data?.message || "failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light px-3">
      <div className="col-12 col-sm-10 col-md-6 col-lg-4 col-xl-3">
        <Card className="shadow-lg rounded-4">
          <Card.Body className="p-4">
            <h4 className="text-center mb-4">Enter New Password</h4>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label>Password</label>
                <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} disabled={loading} />
              </div>

              <div className="mb-3">
                <label>Password</label>
                <input type="password" className="form-control" value={confirmpw} onChange={(e) => setconfirmpw(e.target.value)} disabled={loading} />
              </div>

              <button className="btn btn-primary w-100" disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" />
                    Processing...
                  </>
                ) : (
                  "Update"
                )}
              </button>
            </form>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
