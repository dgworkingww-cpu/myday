import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { initializeTelegramWebApp } from "./platform/telegram";
import "./styles.css";

initializeTelegramWebApp();

// Prevent accidental pinch zoom inside the Telegram Mini App on iOS.
// Single-finger vertical scrolling and normal control interaction remain enabled.
const preventGestureZoom = (event: Event) => event.preventDefault();
const preventMultiTouchZoom = (event: TouchEvent) => {
  if (event.touches.length > 1) event.preventDefault();
};
document.addEventListener("gesturestart", preventGestureZoom, { passive: false });
document.addEventListener("gesturechange", preventGestureZoom, { passive: false });
document.addEventListener("gestureend", preventGestureZoom, { passive: false });
document.addEventListener("touchmove", preventMultiTouchZoom, { passive: false });

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);