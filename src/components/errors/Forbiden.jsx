import { Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function Forbiden() {
  const navigate = useNavigate();

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light px-3">
      <div className="col-12 col-sm-10 col-md-8 col-lg-5 col-xl-4">
        <Card className="shadow-lg rounded-4 text-center">
          <Card.Body className="p-5">
            <div className="mb-4">
              <span style={{ fontSize: "4rem" }}>🚫</span>
            </div>

            <h1 className="fw-bold text-danger">403</h1>
            <h4 className="mb-3">Unauthorized Access</h4>

            <p className="text-muted mb-4">
              Anda tidak memiliki izin untuk mengakses halaman ini.
              <br />
              Silakan kembali ke halaman yang sesuai dengan role anda.
            </p>

            <div className="d-grid gap-2">
              <button className="btn btn-primary" onClick={() => navigate(-1)}>
                ⬅ Kembali
              </button>

              <button className="btn btn-outline-secondary" onClick={() => navigate("/login")}>
                🔑 Login
              </button>
            </div>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
