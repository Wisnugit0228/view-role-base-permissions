import { Modal, Button, Form } from "react-bootstrap";
import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AddPermissionModal({ show, onHide, role, setRoles, setAlert }) {
  const [permissions, setPermissions] = useState([]);
  const [permissionId, setPermissionId] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!show) return;

    async function loadPermissions() {
      try {
        const res = await api.get("/permissions", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        });
        setPermissions(res.data.data);
      } catch (err) {
        console.error(err);
      }
    }

    loadPermissions();
  }, [show]);

  const handleSubmit = async () => {
    if (!permissionId) return alert("Select permission");

    try {
      setLoading(true);

      const res = await api.post(
        "/role-permissions",
        {
          role_id: role.id, // ✅ FIX
          permission_id: permissionId,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        }
      );

      const addedPermission = permissions.find((p) => p.id === permissionId);

      setRoles((prev) =>
        prev.map((r) =>
          r.id === role.id
            ? {
                ...r,
                permissions: [
                  ...r.permissions,
                  {
                    ...addedPermission,
                    RolePermissions: {
                      id: res.data.data, // ID role_permission
                    },
                  },
                ],
              }
            : r
        )
      );

      setAlert({
        type: "success",
        message: "Permission added successfully",
      });

      onHide();
      setPermissionId("");
    } catch (error) {
      console.error(error);
      alert("Failed to add permission");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add Permission</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p>
          Role: <strong>{role?.name}</strong>
        </p>

        <Form.Select value={permissionId} onChange={(e) => setPermissionId(e.target.value)}>
          <option value="">-- Select Permission --</option>
          {permissions.map((p) => (
            <option key={p.id} value={p.id}>
              {p.module} - {p.action}
            </option>
          ))}
        </Form.Select>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Cancel
        </Button>
        <Button variant="success" onClick={handleSubmit} disabled={loading}>
          {loading ? "Saving..." : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
