import "./sidebar.css";
import { Nav, NavDropdown } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import Swal from "sweetalert2";

export default function Sidebar() {
  const navigate = useNavigate();
  const handleLogout = async () => {
    const res = await Swal.fire({
      title: "Yakin ingin logout?",
      text: "Kamu akan keluar dari aplikasi",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, Logout",
      cancelButtonText: "Batal",
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
    });
    if (!res.isConfirmed) return;
    try {
      await api.delete("/Logout");

      localStorage.removeItem("accessToken");
      localStorage.removeItem("role");

      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="sidebar">
      <h4 className="sidebar-title">Menu</h4>
      <Nav defaultActiveKey="/" className="flex-column">
        <Nav.Link href="/dashboard-superadmin">Dashboard</Nav.Link>
        <NavDropdown title="Meta Data" menuVariant="dark">
          <NavDropdown.Item href="/role">Role</NavDropdown.Item>
          <NavDropdown.Item href="/permissions">Permission</NavDropdown.Item>
          <NavDropdown.Item href="/users">User</NavDropdown.Item>
        </NavDropdown>
        <Nav.Link href="/profiles">Profile</Nav.Link>
        <Nav.Link href="/settings">Settings</Nav.Link>

        <Nav.Link as="button" onClick={handleLogout} className="text-start text-danger">
          Logout
        </Nav.Link>
      </Nav>
    </div>
  );
}
