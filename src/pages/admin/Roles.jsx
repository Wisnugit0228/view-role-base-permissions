import { useEffect, useState } from "react";
import api from "../../api/axios";
import Sidebar from "../../components/layout/Sidebar";
import RoleTable from "../../components/admin/RoleTable";
import { Alert } from "react-bootstrap";

export default function Roles() {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState("");

  useEffect(() => {
    async function loadRoles() {
      try {
        const res = await api.get("/roles", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        });
        setRoles(res.data.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    loadRoles();
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "220px", padding: "20px", width: "100%" }}>
        <h3>Role Management</h3>
        {alert && (
          <Alert variant="success" dismissible onClose={() => setAlert("")}>
            {alert}
          </Alert>
        )}
        <p className="text-muted">List of roles dan permissions</p>
        {loading ? <p>loading roles...</p> : <RoleTable roles={roles} setRoles={setRoles} />}
      </div>
    </div>
  );
}
