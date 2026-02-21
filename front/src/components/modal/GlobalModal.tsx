import { useModal } from "../../context/useModal";
import { Modal } from "./Modal";

export function GlobalModal() {
  const { isOpen, title, message, content, onConfirm, closeModal } = useModal();

  if (!isOpen) return null;

  return (
    <Modal onClose={closeModal}>
      {title && <h2>{title}</h2>}
      {message && <p>{message}</p>}
      {content}

      {onConfirm && (
        <button
          className="modal-close"
          onClick={() => {
            onConfirm();
            closeModal();
          }}
        >
          Подтвердить
        </button>
      )}
    </Modal>
  );
}
