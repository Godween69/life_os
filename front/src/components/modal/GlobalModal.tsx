import { useModal } from "../../context/useModal";
import { Modal } from "./Modal"; 

// Компонент-обёртка.
// Берёт состояние из контекста
// и передаёт его в презентационный компонент Modal.
export function GlobalModal() {
  const { isOpen, message, closeModal } = useModal();

  // Если модалка закрыта — ничего не рендерим
  if (!isOpen || !message) return null;

  return <Modal message={message} onClose={closeModal} />;
}
