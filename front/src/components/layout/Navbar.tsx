import { useModal } from "../../context/useModal";
import { FeedbackForm } from "../feedback/FeedbackForm";
import "./Navbar.css";

export const Navbar = () => {
  const { openModal } = useModal();

  const handleFeedbackClick = () => {
    openModal({
      title: "Обратная связь",
      content: <FeedbackForm />,
    });
  };

  return (
    <header className="navbar">
      <div className="navbar__logo">LifeOS</div>

      <button className="navbar__feedback-btn" onClick={handleFeedbackClick}>
        Feedback
      </button>
    </header>
  );
};
