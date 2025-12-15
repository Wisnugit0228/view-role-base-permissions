import { Modal, Button, Form } from "react-bootstrap";
import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function AddUserModal({ show, onHide, setUsers }) {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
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

      const res = await api.post(
        "/add-users",
        { email, password, role },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        }
      );

      // 🔥 OPTIMISTIC UPDATE
      setUsers((prev) => [
        ...prev,
        {
          email,
          roles: [{ name: role }],
          profile: { name: email },
        },
      ]);

      Swal.fire({
        icon: "success",
        title: "Success",
        text: "User added successfully",
      });

      setEmail("");
      setPassword("");
      setRole("");
      onHide();
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to add user",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add User</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control value={email} onChange={(e) => setEmail(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Role</Form.Label>
          <Form.Select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="">-- Select Role --</option>
            {roles.map((r) => (
              <option key={r.id} value={r.name}>
                {r.name}
              </option>
            ))}
          </Form.Select>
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
