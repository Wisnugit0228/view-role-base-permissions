import "./sidebar.css";
import { Nav } from "react-bootstrap";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h4 className="sidebar-title">Menu</h4>
      <Nav defaultActiveKey="/" className="flex-column">
        <Nav.Link href="/dashboard">Dashboard</Nav.Link>
        <Nav.Link href="/profile">Profile</Nav.Link>
        <Nav.Link href="/settings">Settings</Nav.Link>
        <Nav.Link href="/logout">Logout</Nav.Link>
      </Nav>
    </div>
  );
}
