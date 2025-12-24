import { Card, Badge } from "react-bootstrap";

export default function ProfileCard({ user }) {
  if (!user) return null;

  const { email, status, profile, roles } = user;

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <div className="d-flex align-items-center mb-3">
          <img src={profile?.avatar || "https://via.placeholder.com/80"} alt="avatar" width={80} height={80} className="rounded-circle me-3" />
          <div>
            <h5 className="mb-0">{profile?.name || "No Name"}</h5>
            <small className="text-muted">{email}</small>
          </div>
        </div>

        <hr />

        <p>
          <strong>Status:</strong> <Badge bg={status === "active" ? "success" : "secondary"}>{status}</Badge>
        </p>

        <p>
          <strong>Gender:</strong> {profile?.gender || "-"}
        </p>

        <p>
          <strong>Phone:</strong> {profile?.phone || "-"}
        </p>

        <p>
          <strong>Address:</strong> {profile?.address || "-"}
        </p>

        <div>
          <strong>Roles:</strong>{" "}
          {roles.length > 0 ? (
            roles.map((r) => (
              <Badge key={r.name} bg="primary" className="me-1">
                {r.name}
              </Badge>
            ))
          ) : (
            <span className="text-muted">No Role</span>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}
