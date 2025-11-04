import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuthStore } from "./store/useAuthStore";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

  export default function App() {
    const login = useAuthStore((s) => s.login);
    const navigate = useNavigate();

    const initializeAuth = useAuthStore((s) => s.initializeAuth);
    useEffect(() => {
      initializeAuth();
    }, []);

    const handleLoginSuccess = (email, password) => {
    const isValidUser =
      email === "admin@gmail.com" && password === "123456";

    if (!isValidUser) {
      alert("Email atau password salah!");
      return;
    }

    login();
    navigate("/dashboard");
  };


  return (
    <Routes>
      <Route path="/" element={<LoginPage onSuccess={handleLoginSuccess} />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
