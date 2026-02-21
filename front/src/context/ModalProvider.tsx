import { useState } from "react";
import { ModalContext, type ModalOptions } from "./ModalContext";
import "../components/modal/modal.css";


type Props = {
  children: React.ReactNode;
};

export const ModalProvider = ({ children }: Props) => {
  const [modalData, setModalData] = useState<ModalOptions | null>(null);

  const openModal = (options: ModalOptions) => {
    setModalData(options);
  };

  const closeModal = () => {
    setModalData(null);
  };

  return (
    <ModalContext.Provider value={{ openModal, closeModal }}>
      {children}

      {modalData && (
        <div className="modal-overlay">
          <div className="modal-content">
            <p>{modalData.message}</p>

            <button
              className="modal-close"
              onClick={() => {
                modalData.onConfirm?.();
                closeModal();
              }}
            >
              ОК
            </button>
          </div>
        </div>
      )}
    </ModalContext.Provider>
  );
};
