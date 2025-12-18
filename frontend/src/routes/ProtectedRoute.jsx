import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { token, user } = useAuth();

  // Fallback to localStorage
  const authToken = token || localStorage.getItem("token");
  const storedUser = user || JSON.parse(localStorage.getItem("user"));

  // Not logged in
  if (!authToken || !storedUser) {
    return <Navigate to="/login" replace />;
  }

  // Admin-only route
  if (adminOnly && storedUser.role !== "admin") {
    return <Navigate to="/chat" replace />;
  }

  return children;
};

export default ProtectedRoute;
