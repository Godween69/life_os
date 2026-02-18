import { useForm, useWatch } from "react-hook-form";
import { api } from "./api/Api";
import { passwordValidation } from "./passwordValidation";
import "./AuthForms.css";

interface ResetPasswordFormProps {
  onSwitchToLogin: () => void;
  onResetSuccess: (email: string, password: string) => void;
}

interface FormValues {
  password: string;
  confirmPassword: string;
}

interface ResetPasswordResponse {
  email: string;
}

export const ResetPasswordForm = ({
  onSwitchToLogin,
  onResetSuccess,
}: ResetPasswordFormProps) => {
  const token = new URLSearchParams(window.location.search).get("token");

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  // ✅ React Compiler safe
  const password = useWatch({
    control,
    name: "password",
    defaultValue: "",
  });

  const onSubmit = async (formData: FormValues) => {
    if (!token) {
      alert("Недействительный или отсутствующий токен");
      return;
    }

    try {
      const { data } = await api.post<ResetPasswordResponse>(
        "/auth/reset-password",
        {
          token,
          newPassword: formData.password,
        },
      );

      onResetSuccess(data.email, formData.password);
    } catch (error) {
      console.error("Reset password error:", error);
      alert("Ошибка сброса пароля");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="register-form">
      {/* PASSWORD */}
      <div className="form-field">
        <input
          type="password"
          placeholder="Новый пароль"
          {...register("password", passwordValidation)}
        />
        {errors.password && (
          <p className="field-error">{errors.password.message}</p>
        )}
      </div>

      {/* CONFIRM PASSWORD */}
      <div className="form-field">
        <input
          type="password"
          placeholder="Подтвердите пароль"
          {...register("confirmPassword", {
            required: "Подтвердите пароль",
            validate: (value) => value === password || "Пароли не совпадают",
          })}
        />
        {errors.confirmPassword && (
          <p className="field-error">{errors.confirmPassword.message}</p>
        )}
      </div>

      <div className="form-buttons">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Сохранение..." : "Сохранить новый пароль"}
        </button>
      </div>

      <div className="register-wrapper">
        <button type="button" className="register" onClick={onSwitchToLogin}>
          Назад к логину
        </button>
      </div>
    </form>
  );
};
