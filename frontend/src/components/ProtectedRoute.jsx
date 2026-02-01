import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../utils/isAuthenticated";

function ProtectedRoute({ children, role }) {
  const userRole = localStorage.getItem("role");

  if (!isAuthenticated()) return <Navigate to="/login" />;
  if (role && role !== userRole) return <Navigate to="/" />;

  return children;
}

export default ProtectedRoute;
