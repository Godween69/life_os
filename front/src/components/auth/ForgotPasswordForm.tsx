import { useForm } from "react-hook-form";
import { useState } from "react";
import { api } from "./Api";
import axios from "axios";
import { Modal } from "../modal/Modal";
import "./AuthForms.css";

type FormValues = { email: string };

type ForgotPasswordFormProps = {
  onSwitchToLogin: () => void;
};

export const ForgotPasswordForm = ({ onSwitchToLogin }: ForgotPasswordFormProps) => {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>();
  const [modalMessage, setModalMessage] = useState<string | null>(null);

  const onSubmit = async (data: FormValues) => {
    try {
      const response = await api.post("/auth/forgot-password", data);
      setModalMessage(
        response.data?.message
          ? response.data.message
          : `Ссылка для восстановления отправлена на ${data.email}`
      );
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setModalMessage(`Ошибка восстановления: ${err.response?.data?.message || err.message}`);
      } else if (err instanceof Error) {
        setModalMessage(`Ошибка: ${err.message}`);
      } else {
        setModalMessage("Произошла неизвестная ошибка");
      }
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="register-form">
        {Object.keys(errors).length > 0 && <div className="form-error">Исправьте ошибки ввода</div>}

        <div className="form-field">
          <input
            type="email"
            placeholder="Email"
            {...register("email", {
              required: "Email обязателен",
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Неверный формат email" },
            })}
          />
          {errors.email && <p className="field-error">{errors.email.message}</p>}
        </div>

        <div className="form-buttons">
          <button type="submit">Отправить ссылку</button>
        </div>

        <div className="register-wrapper">
          <button type="button" className="register" onClick={onSwitchToLogin}>
            Войти
          </button>
        </div>
      </form>

      {modalMessage && <Modal message={modalMessage} onClose={() => setModalMessage(null)} />}
    </>
  );
};
