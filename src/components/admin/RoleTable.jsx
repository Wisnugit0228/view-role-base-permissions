import { useState } from "react";
import { Table, Badge, Button, Alert } from "react-bootstrap";
import api from "../../api/axios";
import PermissionModal from "./PermissionModal";
import AddRoleModal from "./AddRoleModal";
import Swal from "sweetalert2";

export default function RoleTable({ roles, setRoles }) {
  const [showAddRoleModal, setShowAddRoleModal] = useState(false);
  const [showPermissionModal, setShowPermissionModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [alert, setAlert] = useState(null);

  // ================= DELETE ROLE PERMISSION =================
  const handleDeletePermission = async (rolePermissionId) => {
    try {
      await api.delete(`/role-permissions/${rolePermissionId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });

      setRoles((prev) =>
        prev.map((role) => ({
          ...role,
          permissions: role.permissions.filter((p) => p?.RolePermissions?.id !== rolePermissionId),
        }))
      );

      setAlert({ type: "success", message: "Permission berhasil dihapus" });
    } catch (error) {
      setAlert({ type: "danger", message: "Gagal menghapus permission" });
    }
  };

  // ================= DELETE ROLE =================
  const handleDeleteRole = async (roleId) => {
    const res = await Swal.fire({
      title: "Yakin ingin menghapus role ini?",
      text: "Role akan dihapus secara permanen",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, Hapus",
      cancelButtonText: "Batal",
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
    });
    if (!res.isConfirmed) return;
    try {
      await api.delete(`/roles/${roleId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });

      setRoles((prev) => prev.filter((role) => role.id !== roleId));

      setAlert({ type: "success", message: "Role berhasil dihapus" });
    } catch (error) {
      console.log(error);
      setAlert({ type: "danger", message: "Gagal menghapus role" });
    }
  };

  // ================= OPEN ADD PERMISSION MODAL =================
  const openAddPermission = (role) => {
    setSelectedRole(role);
    setShowPermissionModal(true);
  };

  return (
    <>
      {alert && (
        <Alert variant={alert.type} onClose={() => setAlert(null)} dismissible>
          {alert.message}
        </Alert>
      )}

      <Button className="mb-3" onClick={() => setShowAddRoleModal(true)}>
        + Add Role
      </Button>

      <Table striped bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Role</th>
            <th>Description</th>
            <th>Permissions</th>
            <th width="200">Actions</th>
          </tr>
        </thead>
        <tbody>
          {roles.map((role, index) => (
            <tr key={role.name}>
              <td>{index + 1}</td>
              <td className="fw-bold text-capitalize">{role.name}</td>
              <td>{role.description}</td>
              <td>
                {role.permissions?.map((p, i) => (
                  <div key={i} className="d-flex align-items-center gap-1 mb-1">
                    <Badge bg="primary">{p.module}</Badge>
                    <Badge bg="secondary">{p.action}</Badge>

                    {p.RolePermissions?.id && (
                      <Button size="sm" variant="outline-danger" onClick={() => handleDeletePermission(p.RolePermissions.id)} disabled={role.name === "super admin"}>
                        ✕
                      </Button>
                    )}
                  </div>
                ))}
              </td>
              <td className="d-flex gap-1">
                <Button size="sm" variant="success" onClick={() => openAddPermission(role)}>
                  + Permission
                </Button>

                <Button size="sm" variant="danger" onClick={() => handleDeleteRole(role.id)} disabled={role.name === "super admin"}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* MODAL ADD PERMISSION */}
      {showPermissionModal && <PermissionModal show={showPermissionModal} onHide={() => setShowPermissionModal(false)} role={selectedRole} setRoles={setRoles} setAlert={setAlert} />}

      {/* MODAL ADD ROLE */}
      {showAddRoleModal && <AddRoleModal show={showAddRoleModal} onHide={() => setShowAddRoleModal(false)} setRoles={setRoles} setAlert={setAlert} />}
    </>
  );
}
