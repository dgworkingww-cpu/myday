import React from "react";
import ReactDOM from "react-dom/client";
import "./games/games.css";
import HubTv,{readTvPair} from "./games/HubTv";
window.TUSNYA_APP=true;
const initial=readTvPair();
ReactDOM.createRoot(document.getElementById("root")!).render(<React.StrictMode><HubTv initial={initial} onExit={()=>{location.href=new URL("hub-tv.html",location.href).href;}}/></React.StrictMode>);
