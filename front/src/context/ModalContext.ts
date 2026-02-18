import { createContext } from "react";

// Тип контекста модалки
export type ModalContextType = {
  isOpen: boolean;
  message: string | null;
  openModal: (message: string) => void;
  closeModal: () => void;
};

// Создание самого контекста
// По умолчанию undefined, чтобы отловить использование вне Provider
export const ModalContext = createContext<ModalContextType | undefined>(undefined);
