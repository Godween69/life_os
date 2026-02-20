import { useState } from "react";
import { sendFeedback } from "./api/feedbackApi";
import { isAxiosError } from "../../shared/api/axiosErrorGuard";
import "./Feedback.css";

export const FeedbackForm = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await sendFeedback({ email, message });

      setSuccess(true);
      setEmail("");
      setMessage("");
    } catch (err: unknown) {
      if (isAxiosError(err)) {
        const data = err.response?.data;

        if (
          typeof data === "object" &&
          data !== null &&
          "message" in data
        ) {
          setError(String((data as { message: unknown }).message));
        } else {
          setError("Ошибка отправки");
        }
      } else {
        setError("Неизвестная ошибка");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <h2>Обратная связь</h2>

      <input
        type="email"
        placeholder="Ваш email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <textarea
        placeholder="Сообщение"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
      />

      <button type="submit" disabled={loading}>
        {loading ? "Отправка..." : "Отправить"}
      </button>

      {success && <p className="success">Сообщение отправлено ✅</p>}
      {error && <p className="error">{error}</p>}
    </form>
  );
};
