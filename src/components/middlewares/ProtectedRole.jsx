import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {
  const rolename = localStorage.getItem("role");

  const hasAccess = allowedRoles === rolename;
  console.log(hasAccess);

  if (!hasAccess) {
    return <Navigate to="/forbidden" replace />;
  }
  return children;
}
