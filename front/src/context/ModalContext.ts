import { createContext } from "react";
import type { ReactNode } from "react";
export type ModalOptions = {
  title?: string;
  message?: string;
  content?: ReactNode;
  onConfirm?: () => void;
};

export type ModalContextType = {
  isOpen: boolean;
  title?: string;
  message?: string;
  content?: ReactNode;
  onConfirm?: () => void;
  openModal: (options: ModalOptions) => void;
  closeModal: () => void;
};

export const ModalContext = createContext<ModalContextType | undefined>(
  undefined,
);
