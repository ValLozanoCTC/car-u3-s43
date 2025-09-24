import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// Importacion de app
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Uso del componente: Se usa como si fuera una etiqueta de autocierre <input /> */}
    <App />
  </StrictMode>
);
