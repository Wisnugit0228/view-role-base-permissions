import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Card } from "react-bootstrap";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      const res = await api.post("/Login", { email, password });
      localStorage.setItem("accessToken", res.data.data.accessToken);
      // SET HEADER AGAR SEMUA REQUEST OTOMATIS PAKAI TOKEN
      api.defaults.headers.common["Authorization"] = `Bearer ${res.data.data.accessToken}`;

      const me = await api.get("/myusers", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });

      const roles = me.data.data.roles.map((r) => r.name);
      const roleName = me.data.data.roles[0].name;
      localStorage.setItem("role", roleName);

      if (roles.includes("super admin")) {
        navigate("/dashboard-superadmin");
      } else if (roles.includes("user")) {
        navigate("/dashboard");
      }
    } catch (error) {
      const message = error.response?.data?.message;
      if (message === "please activate your account") {
        const result = await Swal.fire({
          title: "Akun Belum Aktivasi",
          text: "Kode OTP akan dikirim ulang ke email anda",
          icon: "warning",
          confirmButtonText: "Kirim OTP",
          allowOutsideClick: false,
        });
        if (result.isConfirmed) {
          try {
            localStorage.setItem("verifyEmail", email);

            await api.put(`/resendotp/${email}`);

            navigate("/validate-email", {
              state: {
                success: "Kode otp berhasil dikirim ke email anda",
              },
            });
          } catch (error) {
            Swal.fire("Error", "Gagal mengirim OTP", "error");
          }
        }
        return;
      }
      setError(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light px-3">
      <div className="col-12 col-sm-10 col-md-6 col-lg-4 col-xl-3">
        <Card className="shadow-lg rounded-4">
          <Card.Body className="p-4">
            <h4 className="text-center mb-4">Login</h4>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label>Email</label>
                <input className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading} />
              </div>

              <div className="mb-3">
                <label>Password</label>
                <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} disabled={loading} />
              </div>

              <button className="btn btn-primary w-100" disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" />
                    Processing...
                  </>
                ) : (
                  "Login"
                )}
              </button>

              <a href="/register" className="btn btn-link w-100 mt-2">
                Register
              </a>
              <a href="/forget-password" className="btn btn-link w-100">
                Forget Password
              </a>
            </form>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
