import { Modal, Button, Form } from "react-bootstrap";
import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AddNewPermissionModal({ show, onHide, refreshPermissions, setAlert }) {
  const [loading, setLoading] = useState(false);
  const [module, setModule] = useState("");
  const [action, setAction] = useState("");
  const [description, setDescription] = useState("");
  const [roles, setRoles] = useState([]);

  useEffect(() => {
    if (!show) return;

    async function loadRoles() {
      const res = await api.get("/roles", {
        headers: { Authorization: `Bearer ${localStorage.getItem("accessToken")}` },
      });
      setRoles(res.data.data);
    }

    loadRoles();
  }, [show]);

  const handleSubmit = async () => {
    try {
      setLoading(true);

      await api.post(
        "/permissions",
        { module, action, description },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        }
      );

      setAlert("Permission added successfully");

      // 🔥 RE-FETCH DATA
      refreshPermissions();

      setModule("");
      setAction("");
      setDescription("");
      onHide();
    } catch (error) {
      console.error(error);
      setAlert("Failed to add permission");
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
        <Form.Group className="mb-2">
          <Form.Label>Module</Form.Label>
          <Form.Select value={module} onChange={(e) => setModule(e.target.value)}>
            <option value="">-- Select Module --</option>
            {roles.map((r) => (
              <option key={r.id} value={r.name}>
                {r.name}
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Action</Form.Label>
          <Form.Select value={action} onChange={(e) => setAction(e.target.value)}>
            <option value="">-- Select Action --</option>
            <option value="get">get</option>
            <option value="post">post</option>
            <option value="edit">edit</option>
            <option value="delete">delete</option>
          </Form.Select>
        </Form.Group>

        <Form.Group>
          <Form.Label>Description</Form.Label>
          <Form.Control as="textarea" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
        </Form.Group>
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
