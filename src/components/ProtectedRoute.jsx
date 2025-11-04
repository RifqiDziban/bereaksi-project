import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuthStore();

  if (isLoading) return <div>Loading...</div>; // ✅ jangan redirect dulu

  return isAuthenticated ? children : <Navigate to="/" replace />;
}
