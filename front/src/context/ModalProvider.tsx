import { useState } from "react";
import type { ReactNode } from "react";
import { ModalContext } from "./ModalContext";

// Провайдер, который хранит состояние модалки
export function ModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // Открытие модалки
  const openModal = (message: string) => {
    setMessage(message);
    setIsOpen(true);
  };

  // Закрытие модалки
  const closeModal = () => {
    setIsOpen(false);
    setMessage(null);
  };

  return (
    <ModalContext.Provider
      value={{
        isOpen,
        message,
        openModal,
        closeModal,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}
