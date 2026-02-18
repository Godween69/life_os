import "./App.css";
import { Auth } from "./components/auth/Auth";
import { GlobalModal } from "./components/modal/GlobalModal";

export default function App() {
  return (
    <>
      {/* Глобальная модалка */}
      <GlobalModal />

      {/* Основное приложение */}
      <Auth />
    </>
  );
}
