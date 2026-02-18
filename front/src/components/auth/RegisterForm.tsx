import { useForm } from "react-hook-form";
import { useState } from "react";
import { api } from "./api/Api";
import { Modal } from "../modal/Modal";
import { passwordValidation } from "./passwordValidation";
import { isAxiosError } from "./axiosErrorGuard";
import "./AuthForms.css";

type FormValues = {
  email: string;
  password: string;
  confirmPassword: string;
};

type RegisterResponse = {
  message: string;
};

type RegisterFormProps = {
  onRegisterSuccess: (email: string, password: string) => void;
  onSwitchToLogin: () => void;
};

export const RegisterForm = ({
  onRegisterSuccess,
  onSwitchToLogin,
}: RegisterFormProps) => {
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<FormValues>();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState<string>("");
  const [savedData, setSavedData] = useState<{
    email: string;
    password: string;
  } | null>(null);

  const onSubmit = async (data: FormValues) => {
    try {
      const response = await api.post<RegisterResponse>("/auth/register", data);

      setSavedData({
        email: data.email,
        password: data.password,
      });

      setModalMessage(response.data.message);
      setIsModalOpen(true);
    } catch (error: unknown) {
      if (isAxiosError(error)) {
        let message = "Ошибка регистрации";

        if (
          error.response &&
          typeof error.response.data === "object" &&
          error.response.data !== null &&
          "message" in error.response.data &&
          typeof (error.response.data as { message?: unknown }).message ===
            "string"
        ) {
          message = (error.response.data as { message: string }).message;
        } else if (error.message) {
          message = error.message;
        }

        setModalMessage(message);
      } else if (error instanceof Error) {
        setModalMessage(error.message);
      } else {
        setModalMessage("Неизвестная ошибка");
      }

      setIsModalOpen(true);
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);

    if (savedData) {
      onRegisterSuccess(savedData.email, savedData.password);
    }
  };

  return (
    <>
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
          {errors.email && (
            <p className="field-error">{errors.email.message}</p>
          )}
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

        {/* CONFIRM PASSWORD */}
        <div className="form-field">
          <input
            type="password"
            placeholder="Подтвердите пароль"
            {...register("confirmPassword", {
              required: "Подтвердите пароль",
              validate: (value) =>
                value === getValues("password") || "Пароли не совпадают",
            })}
          />
          {errors.confirmPassword && (
            <p className="field-error">{errors.confirmPassword.message}</p>
          )}
        </div>

        <div className="form-buttons">
          <button type="submit">Зарегистрироваться</button>
        </div>

        <div className="register-wrapper">
          <button type="button" className="register" onClick={onSwitchToLogin}>
            Уже есть аккаунт?
          </button>
        </div>
      </form>

      {isModalOpen && (
        <Modal message={modalMessage} onClose={handleModalClose} />
      )}
    </>
  );
};
