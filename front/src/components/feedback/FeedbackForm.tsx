import { useState } from "react";
import { sendFeedback } from "./api/feedbackApi";
import "./Feedback.css";

export const FeedbackForm = () => {
  const [subject, setSubject] = useState("Тема 1");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("idle");

    try {
      await sendFeedback({ subject, message });

      setStatus("success");
      setMessage("");
      setSubject("Тема 1");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <select
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        required
      >
        <option value="Тема 1">Тема 1</option>
        <option value="Тема 2">Тема 2</option>
        <option value="Тема 3">Тема 3</option>
        <option value="Другое">Другое</option>
      </select>

      <textarea
        placeholder="Сообщение"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
        maxLength={2000}
      />

      <button type="submit">Отправить</button>

      {status === "success" && (
        <p className="success">Сообщение отправлено</p>
      )}

      {status === "error" && (
        <p className="error">Ошибка отправки</p>
      )}
    </form>
  );
};
