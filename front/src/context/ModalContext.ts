import { createContext } from "react";

export type ModalOptions = {
  message: string;
  onConfirm?: () => void;
};

export type ModalContextType = {
  openModal: (options: ModalOptions) => void;
  closeModal: () => void;
};

export const ModalContext = createContext<ModalContextType | undefined>(
  undefined
);
