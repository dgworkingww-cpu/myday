import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { initializeTelegramWebApp } from "./platform/telegram";
import "./styles.css";
import "./workspace.css";
import "./prism.css";
import "./prism-motion.css";
import "./prism-align.css";
import "./prism-polish.css";

initializeTelegramWebApp();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);