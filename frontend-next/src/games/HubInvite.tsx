import {useMemo,useState} from "react";
import qrcode from "qrcode-generator";
import {QrCode,Copy,Share2,Check} from "lucide-react";
import {hubTelegramLink,type HubInvite as Invite} from "./hub-invite";
import "./lobby-invite.css";

// Isolated component; mount in the future authenticated hub lobby only.
// QR contains a real standard Telegram /start HTTPS link with quiet zone.
export default function HubInvite({code,role}:Invite){
 const link=hubTelegramLink({code,role});
 const matrix=useMemo(()=>{const qr=qrcode(0,"M");qr.addData(link);qr.make();const n=qr.getModuleCount();let path="";for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))path+=`M${x+4} ${y+4}h1v1h-1z`;return{size:n+8,path};},[link]);
 const [copied,setCopied]=useState(false),[notice,setNotice]=useState("");
 const copy=async()=>{try{await navigator.clipboard.writeText(link);setCopied(true);setNotice("Ссылка скопирована.");}catch{setNotice("Удерживай ссылку, чтобы скопировать.");}};
 const share=async()=>{try{if(navigator.share){await navigator.share({text:"Приглашаю в ТУСНЮ · "+code,url:link});return;}}catch(e){if(e instanceof Error&&e.name==="AbortError")return;}await copy();};
 return <details className="lobby-invite"><summary><QrCode size={20} aria-hidden="true"/><span>{role==="player"?"Игроку":"Зрителю"}<small>QR-код и ссылка</small></span></summary><div className="lobby-invite-body">
 <svg className="lobby-invite-qr" role="img" aria-label={"QR для "+(role==="player"?"игрока":"зрителя")+" "+code} viewBox={`0 0 ${matrix.size} ${matrix.size}`} shapeRendering="crispEdges"><rect width={matrix.size} height={matrix.size} fill="#fff"/><path d={matrix.path} fill="#000"/></svg>
 <strong className="lobby-invite-code">{code}</strong><p>{role==="player"?"Войти в компанию и играть.":"Наблюдать без права голоса."}</p>
 <div className="lobby-invite-actions"><button type="button" onClick={()=>void copy()}>{copied?<Check size={17}/>:<Copy size={17}/>} Копировать</button><button type="button" onClick={()=>void share()}><Share2 size={17}/> Поделиться</button></div><a href={link} target="_blank" rel="noreferrer">Открыть приглашение</a>{notice&&<p role="status">{notice}</p>}</div></details>;
}
