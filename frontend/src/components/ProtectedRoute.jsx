import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children, roles }) {
  const { auth } = useContext(AuthContext);

  // If no token, redirect to login
  if (!auth.token) {
    return <Navigate to="/" replace />;
  }

  // If roles array exists and user role is not allowed
  if (roles && !roles.includes(auth.user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}
