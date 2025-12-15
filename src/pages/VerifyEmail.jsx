import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate, useLocation } from "react-router-dom";
import { Card } from "react-bootstrap";
import Swal from "sweetalert2";

export default function VerifyEmail() {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [timer, setTimer] = useState(60);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  const emailUser = localStorage.getItem("verifyEmail");

  useEffect(() => {
    if (location.state?.success) {
      setSuccess(location.state.success);
    }
  }, [location]);

  useEffect(() => {
    if (timer === 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      const res = await api.put(`/users/${emailUser}`, { otp });
      localStorage.removeItem("verifyEmail");
      const result = await Swal.fire({
        title: "Success",
        text: "Akun berhasil diaktivasi, silahkan login!",
        icon: "success",
        confirmButtonText: "Ok",
        allowOutsideClick: false,
      });
      if (result.isConfirmed) {
        navigate("/login");
      }
      navigate("/login");
    } catch (error) {
      setError(error.response?.data?.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  const resendOtp = async () => {
    setError("");
    setSuccess("");

    try {
      await api.put(`/resendotp/${emailUser}`);
      setSuccess("Kode otp berhasil dikirim ke email anda");
      setTimer(60);
    } catch (error) {
      setError(error.response?.data?.message || "Resend OTP failed");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light px-3">
      <div className="col-12 col-sm-10 col-md-6 col-lg-4 col-xl-3">
        <Card className="shadow-lg rounded-4">
          <Card.Body className="p-4">
            <h4 className="text-center mb-4">Verify Email</h4>

            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label>Otp</label>
                <input className="form-control" value={otp} onChange={(e) => setOtp(e.target.value)} />
              </div>

              <button className="btn btn-primary w-100" disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Processing...
                  </>
                ) : (
                  "Verify"
                )}
              </button>
            </form>
            <button className="btn btn-link w-100" disabled={timer > 0} onClick={resendOtp}>
              {timer > 0 ? `Kirim ulang OTP dalam ${timer} detik` : "Kirim ulang OTP"}
            </button>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
