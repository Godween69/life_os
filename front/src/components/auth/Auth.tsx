import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CSSTransition, SwitchTransition } from "react-transition-group";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";
import { ForgotPasswordForm } from "./ForgotPasswordForm";
import { ResetPasswordForm } from "./ResetPasswordForm";
import { api } from "./api/Api";
import "./AuthForms.css";

type AuthFormType = "login" | "register" | "forgot" | "reset";

interface MeResponse {
  email: string;
}

export const Auth = () => {
  const [activeForm, setActiveForm] = useState<AuthFormType>("login");
  const [isCheckingAuth, setIsCheckingAuth] = useState<boolean>(true);

  const [prefilledEmail, setPrefilledEmail] = useState<string>("");
  const [prefilledPassword, setPrefilledPassword] = useState<string>("");

  const nodeRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    if (token) {
      setActiveForm("reset");
    }
  }, []);

useEffect(() => {
  const checkAuth = async (): Promise<void> => {
    try {
      await api.get<MeResponse>("/auth/me");
      navigate("/dashboard");
    } catch (error) {
      console.error("Ошибка проверки авторизации:", error);
    } finally {
      setIsCheckingAuth(false);
    }
  };

  checkAuth();
}, [navigate]);


  const handleLoginSuccess = async (): Promise<void> => {
    try {
      await api.get<MeResponse>("/auth/me");
      navigate("/dashboard");
    } catch {
      console.error("Ошибка проверки авторизации после логина");
    }
  };

  const handleRegisterSuccess = (email: string, password: string): void => {
    setPrefilledEmail(email);
    setPrefilledPassword(password);
    setActiveForm("login");
  };

  const handleResetSuccess = (): void => {
    window.history.replaceState({}, "", window.location.pathname);
    setActiveForm("login");
  };

  const renderContent = () => {
    if (isCheckingAuth) {
      return <div>Проверка авторизации...</div>;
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

      case "reset": {
        const token =
          new URLSearchParams(window.location.search).get("token") || "";

        return (
          <ResetPasswordForm
            token={token}
            onResetSuccess={handleResetSuccess}
          />
        );
      }

      default:
        return null;
    }
  };

  return (
    <div className="auth-container">
      <SwitchTransition mode="out-in">
        <CSSTransition
          key={activeForm}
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
