import { useNavigate } from "react-router-dom";
import { api } from "../components/auth/api/Api";

export const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error("Logout error:", error);
    }

    navigate("/auth");
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Вы успешно авторизованы.</p>

      <button onClick={handleLogout}>
        Выйти из аккаунта
      </button>
    </div>
  );
};
