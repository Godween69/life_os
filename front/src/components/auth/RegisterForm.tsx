import { useForm } from "react-hook-form";
import { useState } from "react";
import { api } from "./api/Api";
import { getApiErrorMessage } from "./api/apiError";
import type { ApiMessageResponse } from "./api/apiTypes";
import { passwordValidation } from "./passwordValidation";
import { useModal } from "../../context/useModal";
import "./AuthForms.css";

type FormValues = {
  email: string;
  password: string;
  confirmPassword: string;
};

type RegisterFormProps = {
  onSwitchToLogin: () => void;
  onRegisterSuccess: (email: string, password: string) => void;
};

export const RegisterForm = ({
  onSwitchToLogin,
  onRegisterSuccess,
}: RegisterFormProps) => {
  const { openModal } = useModal();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  const [formError, setFormError] = useState<string | null>(null);

  const onSubmit = async (formData: FormValues) => {
    try {
      setFormError(null);

      if (formData.password !== formData.confirmPassword) {
        setFormError("Пароли не совпадают");
        return;
      }

      const response = await api.post<ApiMessageResponse>("/auth/register", {
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      });

      openModal({
        message: response.data.message,
        onConfirm: () => {
          onRegisterSuccess(formData.email, formData.password);
        },
      });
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

      <div className="form-field">
        <input
          type="password"
          placeholder="Подтвердите пароль"
          {...register("confirmPassword", {
            required: "Подтвердите пароль",
          })}
        />
        {errors.confirmPassword && (
          <p className="field-error">{errors.confirmPassword.message}</p>
        )}
      </div>

      {formError && <div className="form-error">{formError}</div>}

      <div className="form-buttons">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Регистрация..." : "Зарегистрироваться"}
        </button>
      </div>

      <div className="register-wrapper">
        <button type="button" className="register" onClick={onSwitchToLogin}>
          Уже есть аккаунт? Войти
        </button>
      </div>
    </form>
  );
};
