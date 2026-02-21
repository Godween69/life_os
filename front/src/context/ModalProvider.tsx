import { useState } from "react";
import { ModalContext, type ModalOptions } from "./ModalContext";

type Props = {
  children: React.ReactNode;
};

export const ModalProvider = ({ children }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [modalState, setModalState] = useState<ModalOptions>({});

  const openModal = (options: ModalOptions) => {
    setModalState(options);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setModalState({});
  };

  return (
    <ModalContext.Provider
      value={{
        isOpen,
        ...modalState,
        openModal,
        closeModal,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
};
