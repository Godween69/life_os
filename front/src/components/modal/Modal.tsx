import "./Modal.css";

type ModalProps = {
  message: string;
  onClose: () => void;
};

export const Modal = ({ message, onClose }: ModalProps) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <p>{message}</p>
        <button className="modal-close" onClick={onClose}>
          Закрыть
        </button>
      </div>
    </div>
  );
};
