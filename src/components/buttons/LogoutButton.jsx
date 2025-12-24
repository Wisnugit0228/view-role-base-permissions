import api from "../../api/axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Yakin ingin logout?",
      text: "Kamu akan keluar dari aplikasi",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, Logout",
      cancelButtonText: "Batal",
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
    });

    if (!result.isConfirmed) return;
    try {
      await api.delete("/Logout");

      localStorage.removeItem("accessToken");
      localStorage.removeItem("role");

      await Swal.fire({
        icon: "success",
        title: "Logout berhasil",
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/login");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Logout gagal",
        text: error?.response?.data?.message || "Terjadi kesalahan",
      });
    }
  };

  return (
    <button className="btn btn-danger mt-3" onClick={handleLogout}>
      Logout
    </button>
  );
}
