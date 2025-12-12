import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function LogoutButton() {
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
    <button className="btn btn-danger mt-3" onClick={handleLogout}>
      Logout
    </button>
  );
}
