import { useForm } from "react-hook-form";
import { useState } from "react";
import { api } from "./Api"; 
import axios from "axios";
import { Modal } from "../modal/Modal";
import "./AuthForms.css";

type FormValues = {
  email: string;
  password: string;
  confirmPassword: string;
};

type RegisterFormProps = {
  onSwitchToLogin: () => void;
};

export const RegisterForm = ({ onSwitchToLogin }: RegisterFormProps) => {
  const { register, handleSubmit, formState: { errors }, getValues } = useForm<FormValues>();
  const [modalMessage, setModalMessage] = useState<string | null>(null);

  const onSubmit = async (data: FormValues) => {
    try {
      const response = await api.post("/auth/register", data);
      setModalMessage(`Регистрация успешна! Ответ сервера: ${JSON.stringify(response.data)}`);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setModalMessage(`Ошибка регистрации: ${err.response?.data?.message || err.message}`);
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
            {...register("email", { required: "Email обязателен" })}
          />
          {errors.email && <p className="field-error">{errors.email.message}</p>}
        </div>

      <div className="form-field">
        <input
          type="password"
          placeholder="Пароль"
          {...register("password", {
            required: "Пароль обязателен",
            pattern: {
              value: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)[A-Za-z\d!@#$%^&*]{6,}$/,
              message: "Введите минимум 6 символов, 1 заглавную букву, 1 цифру",
            },
          })}
        />
        {errors.password && <p className="field-error">{errors.password.message}</p>}
      </div>

        <div className="form-field">
          <input
            type="password"
            placeholder="Подтвердите пароль"
            {...register("confirmPassword", {
              required: "Подтверждение пароля обязательно",
              validate: (value) => value === getValues("password") || "Пароли не совпадают",
            })}
          />
          {errors.confirmPassword && <p className="field-error">{errors.confirmPassword.message}</p>}
        </div>

        <div className="form-buttons">
          <button type="submit">Зарегистрироваться</button>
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
