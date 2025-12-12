import { useEffect, useState } from "react";
import api from "../api/axios";
import LogoutButton from "../components/buttons/LogoutButton";
import Navbarmain from "../components/nav/NavbarMain";
import Sidebar from "../components/layout/Sidebar";

export default function Dashboard() {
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
    <>
      <Navbarmain />
      <div className="container mt-4">
        <h3>Dashboard</h3>
        <p>Welcome: {user?.email}</p>
        <LogoutButton />
      </div>
    </>
  );
}
