import { Modal, Button, Form, Image } from "react-bootstrap";
import { useState } from "react";

export default function EditAvatarModal({ show, onHide, onSubmit, currentAvatar }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(currentAvatar);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);

    if (selected) {
      setPreview(URL.createObjectURL(selected));
    }
  };

  const handleSubmit = () => {
    if (!file) return;
    onSubmit(file);
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Edit Foto Profile</Modal.Title>
      </Modal.Header>

      <Modal.Body className="text-center">
        <Image src={preview || "https://via.placeholder.com/120"} roundedCircle width={120} height={120} className="mb-3" />

        <Form.Group>
          <Form.Control type="file" accept="image/*" onChange={handleFileChange} />
        </Form.Group>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Batal
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          Upload
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
