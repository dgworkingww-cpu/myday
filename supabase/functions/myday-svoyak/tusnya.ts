import {parseLobbyInvite,inviteAppUrl} from "./invite.ts";
// Telegram's public production key verifies Mini App data without storing a bot token.
// https://core.telegram.org/bots/webapps#validating-data-for-third-party-use
const publicKeyHex="e7bf03a2fa4602af4580703d88dda5bb59f32ed8b02a56c187fe7d34caed242d";
export const TUSNYA_BOT_ID="9050111427";
export const TUSNYA_URL="https://dgworkingww-cpu.github.io/myday/next/tusnya.html?v=content24";
export const TUSNYA_NEWS = {
 version: "Новогодний дроп · 20 игр",
 photo: "https://raw.githubusercontent.com/dgworkingww-cpu/myday/279df36c61fc91d5ade6d0525d3bfd373dfed4c9/frontend-next/public/tusnya/news/ny2027-20.jpg",
 caption: "🎄 ТУСНЯ — НОВОГОДНИЙ ДРОП: 20 ИГР!\n\n• Пять новых игр: Аукцион, Суд компании, Мем-баттл, Угадай рейтинг и Что было дальше?\n• Все 20 обложек перерисованы в праздничном стиле.\n• Строгие контексты вопросов: мемы, умное, Новый год, тусовка и отдельно 18+.\n• Удобный поиск, избранное и недавние игры.\n\nЗови друзей и жми кнопку!"
} as const;
const webhookDigest="a33572ff14e67110d5c34042beeffd786018b1e92c071416d608f0e43b9a7cd0";
const enc=new TextEncoder();
const parseHex=(s:string)=>Uint8Array.from(s.match(/../g)??[],x=>parseInt(x,16));
const toHex=(a:ArrayBuffer)=>Array.from(new Uint8Array(a),b=>b.toString(16).padStart(2,"0")).join("");
function equal(a:string,b:string){if(a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0;}
export async function validateTusnyaInitData(raw:string,botId=TUSNYA_BOT_ID,keyBytes=parseHex(publicKeyHex),now=Math.floor(Date.now()/1000)){
 if(!raw||raw.length>12000)throw Error("initData");
 const params=new URLSearchParams(raw),keys=[...params.keys()];
 if(keys.length!==new Set(keys).size)throw Error("duplicate");
 const signature=params.get("signature")||"";
 if(!/^[A-Za-z0-9_-]{86}(?:==)?$/.test(signature))throw Error("signature");
 const date=Number(params.get("auth_date")||0);
 if(!Number.isSafeInteger(date)||!date||date>now+60||now-date>86400)throw Error("date");
 params.delete("signature");params.delete("hash");
 const check=botId+":WebAppData\n"+[...params.entries()].sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>k+"="+v).join("\n");
 const base64=signature.replace(/-/g,"+").replace(/_/g,"/");const bytes=Uint8Array.from(atob(base64.padEnd(Math.ceil(base64.length/4)*4,"=")),c=>c.charCodeAt(0));
 const key=await crypto.subtle.importKey("raw",new Uint8Array(keyBytes).buffer,{name:"Ed25519"},false,["verify"]);
 if(!(await crypto.subtle.verify({name:"Ed25519"},key,bytes,enc.encode(check))))throw Error("invalid signature");
 const user=JSON.parse(params.get("user")||"null");
 if(!user||!Number.isSafeInteger(user.id)||user.id<=0)throw Error("user");
 return String(user.id);
}
export async function validateTusnyaWebhook(secret:string){
 if(!secret||secret.length>256)return false;
 return equal(toHex(await crypto.subtle.digest("SHA-256",enc.encode(secret))),webhookDigest);
}
export function tusnyaBotReply(update:unknown):Record<string,unknown>{
 if(!update||typeof update!=="object")return {};
 const m=(update as {message?:{chat?:{id?:number;type?:string};text?:string}}).message;
 if(!m||m.chat?.type!=="private"||!Number.isSafeInteger(m.chat.id)||typeof m.text!=="string")return {};
 if(!/^\/(?:start|games|help|news|updates)(?:@TYSNYABOT)?(?:\s|$)/i.test(m.text.trim()))return {};
 const match=m.text.trim().match(/^\/start(?:@TYSNYABOT)?\s+(\S+)$/i);
 const payload=match?.[1],invite=parseLobbyInvite(payload);
 if(payload&&invite)return {method:"sendMessage",chat_id:m.chat.id,text:"Тебя зовут в игру! Открой комнату, проверь имя и нажми «Войти». Код: "+invite.code,reply_markup:{inline_keyboard:[[{text:"Войти в комнату · "+invite.code,web_app:{url:inviteAppUrl(TUSNYA_URL,payload)}}]]}};
 // Telegram executes this Bot API method from an authenticated webhook response.
 // No unsolicited broadcasts or stored subscriber identifiers. The latest visual release post
 // is requested by /news, /updates or by opening the bot with /start.
 if(/^\/(?:start|news|updates)(?:@TYSNYABOT)?(?:\s|$)/i.test(m.text.trim()))return {
  method:"sendPhoto",chat_id:m.chat.id,photo:TUSNYA_NEWS.photo,caption:TUSNYA_NEWS.caption,
  reply_markup:{inline_keyboard:[[{text:"🎮 Открыть ТУСНЮ",web_app:{url:TUSNYA_URL}}]]}
 };
 return {method:"sendMessage",chat_id:m.chat.id,text:"🔥 ТУСНЯ — когда просто сидеть уже скучно.\n\n20 игр для друзей, 6 онлайн по коду: «Свояк», «Красный флаг», «На одной волне», «Кто из нас?», «Шпион» и «Самозванец».\n\nВыбирай настроение, собирай компанию и жми кнопку. Весь движ прямо здесь, в Telegram!\n\nЧто нового: /news",reply_markup:{inline_keyboard:[[{text:"🎮 Открыть ТУСНЮ",web_app:{url:TUSNYA_URL}}]]}};
}
