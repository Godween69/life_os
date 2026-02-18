import { useState, useRef, useEffect } from "react";
import { CSSTransition, SwitchTransition } from "react-transition-group";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";
import { ForgotPasswordForm } from "./ForgotPasswordForm";
import { ResetPasswordForm } from "./ResetPasswordForm";
import { api } from "./api/Api";
import "./AuthForms.css";
import { useModal } from "../../context/useModal";

type AuthFormType = "login" | "register" | "forgot" | "reset";

interface MeResponse {
  email: string;
}

export const Auth = () => {
  const [activeForm, setActiveForm] = useState<AuthFormType>("login");
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [userEmail, setUserEmail] = useState<string>("");
  const [isCheckingAuth, setIsCheckingAuth] = useState<boolean>(true);

  const [prefilledEmail, setPrefilledEmail] = useState<string>("");
  const [prefilledPassword, setPrefilledPassword] = useState<string>("");

  const nodeRef = useRef<HTMLDivElement>(null);

  // Подключаем модалку из контекста
  const { openModal } = useModal();

  // Проверяем reset token в URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (token) {
      setActiveForm("reset");
    }
  }, []);

  // Проверка авторизации
  useEffect(() => {
    const checkAuth = async (): Promise<void> => {
      try {
        const response = await api.get<MeResponse>("/auth/me");
        setIsAuthenticated(true);
        setUserEmail(response.data.email);
      } catch {
        setIsAuthenticated(false);
      } finally {
        setIsCheckingAuth(false);
      }
    };

    checkAuth();
  }, []);

  const handleLoginSuccess = async (): Promise<void> => {
    try {
      const response = await api.get<MeResponse>("/auth/me");
      setUserEmail(response.data.email);
      setIsAuthenticated(true);

      setPrefilledEmail("");
      setPrefilledPassword("");
    } catch {
      setIsAuthenticated(false);
    }
  };

  const handleLogout = async (): Promise<void> => {
    try {
      await api.post("/auth/logout");
    } catch (error: unknown) {
      console.error("Logout error:", error);
    }

    setIsAuthenticated(false);
    setUserEmail("");
    setPrefilledEmail("");
    setPrefilledPassword("");
    setActiveForm("login");
  };

  const handleRegisterSuccess = (email: string, password: string): void => {
    setPrefilledEmail(email);
    setPrefilledPassword(password);
    setActiveForm("login");
  };

  const handleResetSuccess = (email: string, password: string): void => {
    setPrefilledEmail(email);
    setPrefilledPassword(password);

    window.history.replaceState({}, "", window.location.pathname);
    setActiveForm("login");
  };

  const renderContent = () => {
    if (isCheckingAuth) {
      return <div>Проверка авторизации...</div>;
    }

    if (isAuthenticated) {
      return (
        <div className="welcome-box">
          <h2>Добро пожаловать, {userEmail}</h2>

          <button
            onClick={() =>
              openModal(`Привет, ${userEmail}. Это глобальная модалка.`)
            }
          >
            Открыть модалку
          </button>

          <button onClick={handleLogout}>Выйти из аккаунта</button>
        </div>
      );
    }

    switch (activeForm) {
      case "login":
        return (
          <LoginForm
            onSwitchToRegister={() => setActiveForm("register")}
            onSwitchToForgot={() => setActiveForm("forgot")}
            onLoginSuccess={handleLoginSuccess}
            defaultEmail={prefilledEmail}
            defaultPassword={prefilledPassword}
          />
        );

      case "register":
        return (
          <RegisterForm
            onSwitchToLogin={() => setActiveForm("login")}
            onRegisterSuccess={handleRegisterSuccess}
          />
        );

      case "forgot":
        return (
          <ForgotPasswordForm onSwitchToLogin={() => setActiveForm("login")} />
        );

      case "reset":
        return (
          <ResetPasswordForm
            onSwitchToLogin={() => setActiveForm("login")}
            onResetSuccess={handleResetSuccess}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="auth-container">
      <SwitchTransition mode="out-in">
        <CSSTransition
          key={isAuthenticated ? "welcome" : activeForm}
          nodeRef={nodeRef}
          timeout={200}
          classNames="fade"
          unmountOnExit
        >
          <div ref={nodeRef}>{renderContent()}</div>
        </CSSTransition>
      </SwitchTransition>
    </div>
  );
};
