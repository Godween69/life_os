import { useForm } from "react-hook-form";
import { useState } from "react";
import { api } from "./api/Api";
import { getApiErrorMessage } from "./api/apiError";
import type { LoginResponse } from "./api/apiTypes";
import { passwordValidation } from "./passwordValidation";
import "./AuthForms.css";

type FormValues = {
  email: string;
  password: string;
  remember: boolean;
};

type LoginFormProps = {
  onSwitchToRegister: () => void;
  onSwitchToForgot: () => void;
  onLoginSuccess: () => void;
  defaultEmail?: string;
  defaultPassword?: string;
};

export const LoginForm = ({
  onSwitchToRegister,
  onSwitchToForgot,
  onLoginSuccess,
  defaultEmail = "",
  defaultPassword = "",
}: LoginFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      email: defaultEmail,
      password: defaultPassword,
      remember: true,
    },
  });

  const [formError, setFormError] = useState<string | null>(null);

  const onSubmit = async (formData: FormValues) => {
    try {
      setFormError(null);

      await api.post<LoginResponse>("/auth/login", formData);

      onLoginSuccess();
    } catch (error) {
      setFormError(getApiErrorMessage(error));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="register-form">
      <div className="form-field">
        <input
          type="email"
          placeholder="Email"
          {...register("email", { required: "Email обязателен" })}
        />
        {errors.email && <p className="field-error">{errors.email.message}</p>}
      </div>

      <div className="form-field">
        <input
          type="password"
          placeholder="Пароль"
          {...register("password", passwordValidation)}
        />
        {errors.password && (
          <p className="field-error">{errors.password.message}</p>
        )}
      </div>

      {formError && <div className="form-error">{formError}</div>}

      <div className="form-remember">
        <label className="remember-label">
          <input type="checkbox" {...register("remember")} />
          Запомнить
        </label>

        <button
          type="button"
          className="pass-remember"
          onClick={onSwitchToForgot}
        >
          Забыли пароль?
        </button>
      </div>

      <div className="form-buttons">
        <button type="submit">Войти</button>
      </div>

      <div className="register-wrapper">
        <button type="button" className="register" onClick={onSwitchToRegister}>
          Зарегистрироваться
        </button>
      </div>
    </form>
  );
};
