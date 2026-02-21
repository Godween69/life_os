import { useForm } from "react-hook-form";
import { useState } from "react";
import { api } from "./api/Api";
import { getApiErrorMessage } from "./api/apiError";
import { useModal } from "../../context/useModal";
import "./AuthForms.css";

type FormValues = {
  email: string;
};

type ForgotPasswordFormProps = {
  onSwitchToLogin: () => void;
};

export const ForgotPasswordForm = ({
  onSwitchToLogin,
}: ForgotPasswordFormProps) => {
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

      await api.post("/auth/forgot-password", formData);

      openModal({
        message: "Если такой email существует, инструкция отправлена на почту",
        onConfirm: () => {
          onSwitchToLogin(); // после закрытия → логин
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
          placeholder="Введите email"
          {...register("email", {
            required: "Email обязателен",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Некорректный email",
            },
          })}
        />
        {errors.email && <p className="field-error">{errors.email.message}</p>}
      </div>

      {formError && <div className="form-error">{formError}</div>}

      <div className="form-buttons">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Отправка..." : "Отправить"}
        </button>
      </div>

      <div className="register-wrapper">
        <button type="button" className="register" onClick={onSwitchToLogin}>
          Назад ко входу
        </button>
      </div>
    </form>
  );
};
