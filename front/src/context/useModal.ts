import { useContext } from "react";
import { ModalContext } from "./ModalContext";

// Кастомный хук для удобного доступа к контексту
export function useModal() {
  const context = useContext(ModalContext);

  // Защита от использования вне провайдера
  if (!context) {
    throw new Error("useModal должен использоваться внутри ModalProvider");
  }

  return context;
}
