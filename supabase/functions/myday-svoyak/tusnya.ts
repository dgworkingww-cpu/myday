import {parseLobbyInvite,inviteAppUrl,parseHubStart,hubStartUrl} from "./invite.ts";
// Telegram's public production key verifies Mini App data without storing a bot token.
// https://core.telegram.org/bots/webapps#validating-data-for-third-party-use
const publicKeyHex="e7bf03a2fa4602af4580703d88dda5bb59f32ed8b02a56c187fe7d34caed242d";
export const TUSNYA_BOT_ID="9050111427";
export const TUSNYA_URL="https://dgworkingww-cpu.github.io/myday/next/tusnya.html?v=memes35";
export const TUSNYA_NEWS = {
 version: "Мемы без подмен · 35",
 photo: "https://raw.githubusercontent.com/dgworkingww-cpu/myday/bf7acc882af3ea8041f76c2fb221215fe22b7fe6/frontend-next/public/tusnya/news/memes-v35.jpg",
 caption: "🔥 ТУСНЯ 35 — МЕМЫ БЕЗ ПОДМЕН\n\n• В «Свояке» случайные фотки больше не выдаются за мемы: перенесли 25 фотозаданий в подходящие темы. Добавили 10 новых вопросов и два проверенных видеозадания, 971 активный вопрос.\n• В Мем-баттле отдельно настоящие оригиналы и свои подписи. Первый оригинал — вирусный кадр NASA, без выдуманной картинки.\n• В «Пяти секундах» необязательный аудиоблиц с авторским исполнением 6–7; в «Свояке» фото загружается до отсчёта, а сломанный файл можно пропустить.\n• Новые совместимые онлайн-комнаты «Свояка» используют актуальную базу. В пяти других онлайн-играх заменены 20 слабых вопросов.\n• В «Крокодиле» и «Скажи иначе» показанная карточка не повторяется после завершения хода. Редактура всех 20 игр продолжается.\n\nПопробуйте обновлённые темы и оцените карточки после ответа."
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
 if(!/^\/(?:start|games|help|news|updates|hub)(?:@TYSNYABOT)?(?:\s|$)/i.test(m.text.trim()))return {};
 const match=m.text.trim().match(/^\/start(?:@TYSNYABOT)?\s+(\S+)$/i);
 const payload=match?.[1],invite=parseLobbyInvite(payload);
 const hub=parseHubStart(payload);
 if(hub||/^\/hub(?:@TYSNYABOT)?(?:\s|$)/i.test(m.text.trim()))return {method:"sendMessage",chat_id:m.chat.id,text:hub?"Общая комната "+hub.code+" · "+(hub.role==="player"?"Игрок":"Зритель")+". Вход подтверждается в приложении.":"Общая комната: компания, голосование за игру и общий зачёт.",reply_markup:{inline_keyboard:[[{text:hub?"Войти в общую комнату":"Открыть общую комнату",web_app:{url:hubStartUrl(TUSNYA_URL,payload)}}]]}};
 if(payload&&invite)return {method:"sendMessage",chat_id:m.chat.id,text:"Тебя зовут в игру! Открой комнату, проверь имя и нажми «Войти». Код: "+invite.code,reply_markup:{inline_keyboard:[[{text:"Войти в комнату · "+invite.code,web_app:{url:inviteAppUrl(TUSNYA_URL,payload)}}]]}};
 // Telegram executes this Bot API method from an authenticated webhook response.
 // No unsolicited broadcasts or stored subscriber identifiers. The latest visual release post
 // is requested by /news, /updates or by opening the bot with /start.
 if(/^\/(?:start|news|updates)(?:@TYSNYABOT)?(?:\s|$)/i.test(m.text.trim()))return {
  method:"sendPhoto",chat_id:m.chat.id,photo:TUSNYA_NEWS.photo,caption:TUSNYA_NEWS.caption,
  reply_markup:{inline_keyboard:[[{text:"🎮 Открыть ТУСНЮ",web_app:{url:TUSNYA_URL}}]]}
 };
 return {method:"sendMessage",chat_id:m.chat.id,text:"🔥 ТУСНЯ — когда просто сидеть уже скучно.\n\n20 игр для друзей, 9 онлайн по коду: «Свояк», «Красный флаг», «На одной волне», «Кто из нас?», «Шпион», «Самозванец», «Мем-баттл», «Испорченный телефон» и «Две правды, одна ложь».\n\nВыбирай настроение, собирай компанию и жми кнопку. Весь движ прямо здесь, в Telegram!\n\nЧто нового: /news",reply_markup:{inline_keyboard:[[{text:"🎮 Открыть ТУСНЮ",web_app:{url:TUSNYA_URL}}]]}};
}
