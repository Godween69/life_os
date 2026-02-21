import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { GlobalModal } from "./components/modal/GlobalModal";
import { AuthPage } from "./pages/AuthPage";
import { Dashboard } from "./pages/DashboardPage";
import { ResetPasswordPage } from "./pages/ResetPasswordPage";
import { VerifyEmailPage } from "./pages/VerifyEmailPage";
import { Layout } from "./components/layout/layout"; 

export default function App() {
  return (
    <BrowserRouter>
      <GlobalModal />

      <Routes>
        {/* Страницы без navbar */}
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/auth/reset-password/:token" element={<ResetPasswordPage />} />
        <Route path="/auth/verify/:token" element={<VerifyEmailPage />} />

        {/* Страницы с navbar */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>

        <Route path="*" element={<Navigate to="/auth" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
