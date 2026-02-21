import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { LoginForm } from "../components/auth/LoginForm";
import { RegisterForm } from "../components/auth/RegisterForm";
import { ForgotPasswordForm } from "../components/auth/ForgotPasswordForm";
import { ResetPasswordForm } from "../components/auth/ResetPasswordForm";

type View = "login" | "register" | "forgot";

export const AuthPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const resetToken = searchParams.get("token");

  const [view, setView] = useState<View>("login");

  // ====================================
  // Если пришли по ссылке сброса пароля
  // ====================================
  if (resetToken) {
    return (
      <div className="auth-container">
        <ResetPasswordForm
          token={resetToken}
          onResetSuccess={() => navigate("/", { replace: true })}
        />
      </div>
    );
  }

  // ====================================
  // Обычный auth flow
  // ====================================
  return (
    <div className="auth-container">
      {view === "login" && (
        <LoginForm
          onSwitchToRegister={() => setView("register")}
          onSwitchToForgot={() => setView("forgot")}
          onLoginSuccess={() => navigate("/dashboard")}
        />
      )}

      {view === "register" && (
        <RegisterForm
          onSwitchToLogin={() => setView("login")}
          onRegisterSuccess={() => setView("login")}
          // После успешной регистрации возвращаем на login
          // (модалка уже показывается внутри RegisterForm)
        />
      )}

      {view === "forgot" && (
        <ForgotPasswordForm onSwitchToLogin={() => setView("login")} />
      )}
    </div>
  );
};
