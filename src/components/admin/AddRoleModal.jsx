import { Modal, Button, Form } from "react-bootstrap";
import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AddRoleModal({ show, onHide, setRoles, setAlert }) {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async () => {
    try {
      const res = await api.post(
        "/roles",
        {
          name,
          description,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        }
      );
      setRoles((prev) => [
        ...prev,
        {
          id: res.data.data.id,
          name,
          description,
          pemissions: [],
        },
      ]);
      setAlert({
        type: "success",
        message: "Role added successfully",
      });
      setName("");
      setDescription("");
      onHide();
    } catch (error) {
      console.error(error);
      alert("Failed to add role");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add Role</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form.Group className="mb-3">
          <Form.Label>Role Name</Form.Label>
          <Form.Control placeholder="e.g admiin" value={name} onChange={(e) => setName(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control as="textarea" rows={3} placeholder="Role Description" value={description} onChange={(e) => setDescription(e.target.value)} />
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
