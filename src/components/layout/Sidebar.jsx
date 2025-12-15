import "./sidebar.css";
import { Nav, NavDropdown } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function Sidebar() {
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      await api.delete("/Logout");

      localStorage.removeItem("accessToken");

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
        <Nav.Link href="/profile">Profile</Nav.Link>
        <Nav.Link href="/settings">Settings</Nav.Link>

        <Nav.Link as="button" onClick={handleLogout} className="text-start">
          Logout
        </Nav.Link>
      </Nav>
    </div>
  );
}
