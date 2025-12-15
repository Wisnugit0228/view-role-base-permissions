import { useEffect, useState } from "react";

import api from "../../api/axios";
import Sidebar from "../../components/layout/Sidebar";
import PermissionTable from "../../components/admin/PermissionTabel";
import { Alert } from "react-bootstrap";

export default function Permissions() {
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);

  const fetchPermissions = async () => {
    try {
      const res = await api.get("/permissions", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      setPermissions(res.data.data);
    } catch (error) {
      console.error(error);
      setAlert("Failed to load permissions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPermissions();
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ marginLeft: "220px", padding: "20px", width: "100%" }}>
        <h3>Permissions Management</h3>

        {alert && (
          <Alert variant="success" dismissible onClose={() => setAlert(null)}>
            {alert}
          </Alert>
        )}

        {loading ? <p>Loading permissions...</p> : <PermissionTable permissions={permissions} refreshPermissions={fetchPermissions} setAlert={setAlert} />}
      </div>
    </div>
  );
}
