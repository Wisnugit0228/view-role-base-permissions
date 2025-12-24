import { use, useState } from "react";
import { Table, Badge, Button, Alert } from "react-bootstrap";
import api from "../../api/axios";
import Swal from "sweetalert2";
import AddUserModal from "./AddUserModal";

export default function UserTable({ users, setUsers }) {
  const [alert, setAlert] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // ================= DELETE USER =================
  const handleDeleteUser = async (email) => {
    const res = await Swal.fire({
      title: "Yakin ingin menghapus user ini?",
      text: "User akan dihapus secara permanen",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, Hapus",
      cancelButtonText: "Batal",
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
    });
    if (!res.isConfirmed) return;

    try {
      await api.delete(`/users/${email}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("accessToken")}` },
      });

      setUsers((prev) => prev.filter((u) => u.email !== email));
      setAlert({ type: "success", message: "User berhasil dihapus" });
    } catch (error) {
      console.error(error);
      setAlert({ type: "danger", message: "Gagal menghapus user" });
    }
  };

  return (
    <>
      {alert && (
        <Alert variant={alert.type} onClose={() => setAlert(null)} dismissible>
          {alert.message}
        </Alert>
      )}

      <Button className="mb-3" onClick={() => setShowAddModal(true)}>
        + Add User
      </Button>

      <Table striped bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Role</th>
            <th width="200">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => {
            const isSuperAdmin = user.roles.some((role) => role.name.toLowerCase() === "super admin");

            return (
              <tr key={user.email}>
                <td>{index + 1}</td>
                <td className="fw-bold text-capitalize">{user.profile.name || user.email}</td>
                <td>{user.email}</td>
                <td>
                  <Badge bg={user.status === "active" ? "success" : "warning"} text="light">
                    {user.status}
                  </Badge>
                </td>
                <td>
                  {user.roles.length > 0
                    ? user.roles.map((role) => (
                        <Badge key={role.name} bg="primary" className="me-1">
                          {role.name}
                        </Badge>
                      ))
                    : "No Role"}
                </td>
                <td className="d-flex gap-1">
                  <Button size="sm" variant="warning">
                    Edit
                  </Button>
                  <Button size="sm" variant="danger" disabled={isSuperAdmin} onClick={() => handleDeleteUser(user.email)}>
                    Delete
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
      {showAddModal && <AddUserModal show={showAddModal} onHide={() => setShowAddModal(false)} setUsers={setUsers} />}
    </>
  );
}
