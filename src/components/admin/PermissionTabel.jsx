import { useState } from "react";
import { Table, Badge, Button } from "react-bootstrap";
import AddNewPermissionModal from "./AddNewPermisionModal";
import Swal from "sweetalert2";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function PermissionTable({ permissions, refreshPermissions, setAlert }) {
  const [showAddModal, setShowAddModal] = useState(false);
  const navigate = useNavigate();

  const handleDelete = async (id) => {
    const res = await Swal.fire({
      title: "Yakin ingin menghapus permission ini?",
      text: "Permission akan dihapus secara permanen",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, Hapus",
      cancelButtonText: "Batal",
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
    });
    if (!res.isConfirmed) return;
    try {
      await api.delete(`/permissions/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });

      Swal.fire({
        icon: "success",
        title: "Permission berhasil dihapus",
      });
      navigate("/permissions");

      refreshPermissions();
    } catch (error) {
      setAlert({ type: "danger", message: "Gagal menghapus permission" });
      console.log(error);
    }
  };

  return (
    <>
      <Button className="mb-3" onClick={() => setShowAddModal(true)}>
        + Add Permission
      </Button>

      <Table striped bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Module</th>
            <th>Action</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {permissions.map((p, index) => (
            <tr key={p.id}>
              <td>{index + 1}</td>
              <td>
                <Badge bg="primary">{p.module}</Badge>
              </td>
              <td>
                <Badge bg="secondary">{p.action}</Badge>
              </td>
              <td>{p.description}</td>
              <td>
                <Button variant="danger" size="sm" onClick={() => handleDelete(p.id)}>
                  delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <AddNewPermissionModal show={showAddModal} onHide={() => setShowAddModal(false)} refreshPermissions={refreshPermissions} setAlert={setAlert} />
    </>
  );
}
