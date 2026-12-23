import {useMemo,useState} from "react";
import qrcode from "qrcode-generator";
import {QrCode,Copy,Share2,Check} from "lucide-react";
import {inviteLink,type InviteGame} from "../../../supabase/functions/myday-svoyak/invite";
import "./lobby-invite.css";

function matrix(value:string){
 const qr=qrcode(0,"M");qr.addData(value);qr.make();
 const n=qr.getModuleCount();let path="";
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))path+=`M${x+4} ${y+4}h1v1h-1z`;
 return {size:n+8,path};
}
export default function LobbyInvite({game,code}:{game:InviteGame;code:string}){
 const link=inviteLink(game,code);
 const qr=useMemo(()=>link?matrix(link):null,[link]);
 const [copied,setCopied]=useState(false),[notice,setNotice]=useState("");
 if(!link||!qr)return null;
 const copy=async()=>{try{await navigator.clipboard.writeText(link);setCopied(true);setNotice("Ссылка скопирована.");}catch{setNotice("Нажми и удерживай ссылку, чтобы скопировать.");}};
 const share=async()=>{try{if(navigator.share){await navigator.share({text:"Приглашаю в ТУСНЮ · "+code,url:link});return;}}catch(e){if(e instanceof Error&&e.name==="AbortError")return;}await copy();};
 return <details className="lobby-invite">
  <summary><QrCode size={20} aria-hidden="true"/><span>Вход по QR-коду<small>Покажи другу или отправь ссылку</small></span></summary>
  <div className="lobby-invite-body">
   <svg className="lobby-invite-qr" role="img" aria-label={"QR приглашение в комнату "+code} viewBox={`0 0 ${qr.size} ${qr.size}`} shapeRendering="crispEdges"><rect width={qr.size} height={qr.size} fill="#fff"/><path d={qr.path} fill="#000"/></svg>
   <strong className="lobby-invite-code">{code}</strong>
   <p>Открой камерой → Telegram → кнопку «Войти в комнату». На другом телефоне останется подтвердить вход.</p>
   <div className="lobby-invite-actions"><button type="button" onClick={()=>void copy()}>{copied?<Check size={17}/>:<Copy size={17}/>} Копировать</button><button type="button" onClick={()=>void share()}><Share2 size={17}/> Поделиться</button></div>
   <a href={link} target="_blank" rel="noreferrer">Открыть приглашение</a>
   {notice&&<p role="status">{notice}</p>}
  </div>
 </details>;
}
