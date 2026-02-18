import { useForm } from "react-hook-form";
import { useState } from "react";
import { api } from "./api/Api";
import { passwordValidation } from "./passwordValidation";
import { isAxiosError } from "./axiosErrorGuard";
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

  const onSubmit = async (data: FormValues) => {
    try {
      setFormError(null);

      await api.post("/auth/login", data);

      onLoginSuccess();
    } catch (error: unknown) {
      if (isAxiosError(error)) {
        const message =
          (error.response?.data as { message?: string })?.message ??
          "Ошибка входа. Попробуйте снова.";

        if (message === "Please verify your email first") {
          setFormError("Пожалуйста, подтвердите email перед входом.");
        } else if (message === "Invalid credentials") {
          setFormError("Неверный email или пароль.");
        } else {
          setFormError(message);
        }
      } else {
        setFormError("Неизвестная ошибка.");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="register-form">
      {/* EMAIL */}
      <div className="form-field">
        <input
          type="email"
          placeholder="Email"
          {...register("email", {
            required: "Email обязателен",
            pattern: {
              value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(com|ru|net|org)$/,
              message:
                "Email должен содержать @ и заканчиваться на .com, .ru, .net или .org",
            },
          })}
        />
        {errors.email && <p className="field-error">{errors.email.message}</p>}
      </div>

      {/* PASSWORD */}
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

      {/* Общая ошибка */}
      {formError && <div className="form-error">{formError}</div>}

      {/* Remember + Forgot */}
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

      {/* Submit */}
      <div className="form-buttons">
        <button type="submit">Войти</button>
      </div>

      {/* Register switch */}
      <div className="register-wrapper">
        <button type="button" className="register" onClick={onSwitchToRegister}>
          Зарегистрироваться
        </button>
      </div>
    </form>
  );
};
