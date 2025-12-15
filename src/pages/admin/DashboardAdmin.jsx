import { useEffect, useState } from "react";
import LogoutButton from "../../components/buttons/LogoutButton";
// import Navbarmain from "../components/nav/NavbarMain";
import api from "../../api/axios";
import Sidebar from "../../components/layout/Sidebar";

export default function DashboardAdmin() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get("/myusers", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        });

        setUser(res.data.data);
      } catch (error) {
        setUser(null);
      }
    }
    load();
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ marginLeft: "220px", padding: "20px" }}>
        <h3>Dashboard</h3>
        <p>Welcome to your dashboard!</p>
      </div>
    </div>
  );
}
