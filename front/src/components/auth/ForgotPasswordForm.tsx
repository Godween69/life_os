import { useForm } from "react-hook-form";
import { useState } from "react";
import { api } from "./api/Api";
import { getApiErrorMessage } from "./api/apiError";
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
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const onSubmit = async (formData: FormValues) => {
    try {
      setFormError(null);
      setSuccessMessage(null);

      await api.post("/auth/forgot-password", formData);

      setSuccessMessage(
        "Если такой email существует, инструкция отправлена на почту",
      );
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
          {...register("email", { required: "Email обязателен" })}
        />
        {errors.email && <p className="field-error">{errors.email.message}</p>}
      </div>

      {formError && <div className="form-error">{formError}</div>}
      {successMessage && <div className="form-success">{successMessage}</div>}

      <div className="form-buttons">
        <button type="submit">Отправить</button>
      </div>

      <div className="register-wrapper">
        <button type="button" className="register" onClick={onSwitchToLogin}>
          Назад ко входу
        </button>
      </div>
    </form>
  );
};
