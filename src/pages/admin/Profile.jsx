import { useEffect, useState } from "react";
import api from "../../api/axios";
import Sidebar from "../../components/layout/Sidebar";
import ProfileCard from "../../components/profile/ProfileCard";
import EditProfileModal from "../../components/profile/EditProfileModal";
import EditAvatarModal from "../../components/profile/EditAvatarModal";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showEdit, setShowEdit] = useState(false);
  const [showAvatar, setShowAvatar] = useState(false);

  const fetchProfile = async () => {
    try {
      const res = await api.get("/profiles", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      setUser(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const updateProfile = async (data) => {
    await api.put("/profiles", data, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
    });
    setShowEdit(false);
    fetchProfile();
  };

  const updateAvatar = async (file) => {
    const formData = new FormData();
    formData.append("image", file);

    await api.put("/profiles/avatar", formData, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        "Content-Type": "multipart/form-data",
      },
    });

    setShowAvatar(false);
    fetchProfile();
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ marginLeft: "220px", padding: "20px", width: "100%" }}>
        <h3>My Profile</h3>

        {loading ? (
          <p>Loading profile...</p>
        ) : (
          <>
            <ProfileCard user={user} />

            <div className="mt-3 d-flex gap-2">
              <button className="btn btn-outline-primary" onClick={() => setShowEdit(true)}>
                Edit Profile
              </button>
              <button className="btn btn-outline-secondary" onClick={() => setShowAvatar(true)}>
                Edit Foto
              </button>
            </div>
          </>
        )}
      </div>

      <EditProfileModal show={showEdit} onHide={() => setShowEdit(false)} user={user} onSubmit={updateProfile} />

      <EditAvatarModal show={showAvatar} onHide={() => setShowAvatar(false)} currentAvatar={user?.profile?.avatar} onSubmit={updateAvatar} />
    </div>
  );
}
