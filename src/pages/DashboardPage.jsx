import { useAuthStore } from "../store/useAuthStore";
import { useNavigate } from "react-router-dom";

export default function DashboardPage() {
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Dashboard ✅</h1>
      <p>Selamat datang, kamu berhasil login!</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
