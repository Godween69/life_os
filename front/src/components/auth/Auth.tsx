import { useState, useRef } from "react";
import { CSSTransition, SwitchTransition } from "react-transition-group";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";
import { ForgotPasswordForm } from "./ForgotPasswordForm";
import "./AuthForms.css";

export const Auth = () => {
  const [activeForm, setActiveForm] = useState<"login" | "register" | "forgot">("login");
  const nodeRef = useRef<HTMLDivElement>(null);

  const renderForm = () => {
    switch (activeForm) {
      case "login":
        return (
          <LoginForm
            onSwitchToRegister={() => setActiveForm("register")}
            onSwitchToForgot={() => setActiveForm("forgot")}
          />
        );
      case "register":
        return <RegisterForm onSwitchToLogin={() => setActiveForm("login")} />;
      case "forgot":
        return <ForgotPasswordForm onSwitchToLogin={() => setActiveForm("login")} />;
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
          <div ref={nodeRef}>
            {renderForm()}
          </div>
        </CSSTransition>
      </SwitchTransition>
    </div>
  );
};
