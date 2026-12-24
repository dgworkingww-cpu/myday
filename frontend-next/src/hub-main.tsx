import React from "react";
import ReactDOM from "react-dom/client";
import "./games/games.css";
import HubLobby from "./games/HubLobby";
import {initializeTelegramWebApp} from "./platform/telegram";
window.TUSNYA_APP=true;
initializeTelegramWebApp();
ReactDOM.createRoot(document.getElementById("root")!).render(<React.StrictMode><HubLobby onBack={()=>{window.location.href=new URL("tusnya.html",window.location.href).href;}}/></React.StrictMode>);
