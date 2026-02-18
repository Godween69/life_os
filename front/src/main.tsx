import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ModalProvider } from "./context/ModalProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* Провайдер оборачивает всё приложение */}
    <ModalProvider>
      <App />
    </ModalProvider>
  </StrictMode>
);
