import { useEffect, useState } from "react";
import api from "../../api/axios";
import Sidebar from "../../components/layout/Sidebar";
import UserTable from "../../components/admin/UserTable";
import { Alert } from "react-bootstrap";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState("");

  useEffect(() => {
    async function loadUsers() {
      try {
        const res = await api.get("/users", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        });
        setUsers(res.data.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "220px", padding: "20px", width: "100%" }}>
        <h3>Users Management</h3>
        {alert && (
          <Alert variant="success" dismissible onClose={() => setAlert("")}>
            {alert}
          </Alert>
        )}
        <p className="text-muted">List of Users dan role</p>
        {loading ? <p>loading Users...</p> : <UserTable users={users} setUsers={setUsers} />}
      </div>
    </div>
  );
}
