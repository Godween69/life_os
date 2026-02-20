import { useForm } from "react-hook-form";
import { useState } from "react";
import { api } from "./api/Api";
import { getApiErrorMessage } from "./api/apiError";
import { passwordValidation } from "./passwordValidation";
import "./AuthForms.css";

type FormValues = {
  password: string;
};

type ResetPasswordFormProps = {
  token: string;
};

export const ResetPasswordForm = ({ token }: ResetPasswordFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  const [formError, setFormError] = useState<string | null>(null);

  const onSubmit = async (data: FormValues) => {
    try {
      setFormError(null);

      await api.post(`/auth/reset-password/${token}`, {
        newPassword: data.password,
      });

      alert("Пароль успешно изменён");
    } catch (error) {
      setFormError(getApiErrorMessage(error));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="register-form">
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

      {formError && <div className="form-error">{formError}</div>}

      <div className="form-buttons">
        <button type="submit">Сменить пароль</button>
      </div>
    </form>
  );
};
