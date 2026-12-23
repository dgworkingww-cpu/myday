// Same audited Telegram Ed25519 production verifier as myday-svoyak.
// https://core.telegram.org/bots/webapps#validating-data-for-third-party-use
const publicKeyHex="e7bf03a2fa4602af4580703d88dda5bb59f32ed8b02a56c187fe7d34caed242d";
export const TUSNYA_BOT_ID="9050111427";
const enc=new TextEncoder();
const parseHex=(s:string)=>Uint8Array.from(s.match(/../g)??[],x=>parseInt(x,16));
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
