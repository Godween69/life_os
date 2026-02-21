import { useForm, useWatch } from "react-hook-form";
import { useState } from "react";
import { api } from "./api/Api";
import { getApiErrorMessage } from "./api/apiError";
import { passwordValidation } from "./passwordValidation";
import { useModal } from "../../context/useModal";
import type { ApiMessageResponse } from "./api/apiTypes";
import "./AuthForms.css";

type FormValues = {
  password: string;
  confirmPassword: string;
};

type ResetPasswordFormProps = {
  token: string;
  onResetSuccess: () => void;
};

export const ResetPasswordForm = ({
  token,
  onResetSuccess,
}: ResetPasswordFormProps) => {
  const { openModal } = useModal();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  const [formError, setFormError] = useState<string | null>(null);

  // ✅ Правильная подписка на password
  const passwordValue = useWatch({
    control,
    name: "password",
  });

  const onSubmit = async (data: FormValues) => {
    try {
      setFormError(null);

      const response = await api.post<ApiMessageResponse>(
        "/auth/reset-password",
        {
          token,
          newPassword: data.password,
        },
      );

      openModal({
        message: response.data.message,
        onConfirm: () => {
          onResetSuccess(); // редирект на /auth
        },
      });
    } catch (error) {
      setFormError(getApiErrorMessage(error));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="register-form">
      {/* Новый пароль */}
      <div className="form-field">
        <input
          type="password"
          placeholder="Введите новый пароль"
          autoComplete="new-password"
          {...register("password", passwordValidation)}
        />
        {errors.password && (
          <p className="field-error">{errors.password.message}</p>
        )}
      </div>

      {/* Подтверждение пароля */}
      <div className="form-field">
        <input
          type="password"
          placeholder="Подтвердите пароль"
          autoComplete="new-password"
          {...register("confirmPassword", {
            required: "Подтверждение пароля обязательно",
            validate: (value) =>
              value === passwordValue || "Пароли не совпадают",
          })}
        />
        {errors.confirmPassword && (
          <p className="field-error">{errors.confirmPassword.message}</p>
        )}
      </div>

      {/* Ошибка с сервера */}
      {formError && <div className="form-error">{formError}</div>}

      <div className="form-buttons">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Сохранение..." : "Подтвердить"}
        </button>
      </div>
    </form>
  );
};
