import {test} from "node:test";
import assert from "node:assert/strict";
import {validateTusnyaInitData,validateTusnyaWebhook,tusnyaBotReply,TUSNYA_BOT_ID,TUSNYA_URL} from "../../supabase/functions/myday-svoyak/tusnya.ts";
const enc=new TextEncoder();
test("Telegram third-party signature binds authenticated user and bot, rejects tampering and stale data",async()=>{
 const {privateKey,publicKey}=await crypto.subtle.generateKey("Ed25519",true,["sign","verify"]);
 const pub=new Uint8Array(await crypto.subtle.exportKey("raw",publicKey));
 const now=Math.floor(Date.now()/1000);
 const params=new URLSearchParams({auth_date:String(now),user:JSON.stringify({id:12345}),query_id:"test"});
 const check=TUSNYA_BOT_ID+":WebAppData\n"+[...params.entries()].sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>k+"="+v).join("\n");
 params.set("signature",Buffer.from(await crypto.subtle.sign("Ed25519",privateKey,enc.encode(check))).toString("base64url"));
 params.set("hash","0".repeat(64));
 assert.equal(await validateTusnyaInitData(params.toString(),TUSNYA_BOT_ID,pub,now),"12345");
 await assert.rejects(validateTusnyaInitData(params.toString(),"9876",pub,now));
 await assert.rejects(validateTusnyaInitData(params.toString(),TUSNYA_BOT_ID,pub,now+86401));
 params.set("user",JSON.stringify({id:9876}));
 await assert.rejects(validateTusnyaInitData(params.toString(),TUSNYA_BOT_ID,pub,now));
 assert.equal(await validateTusnyaWebhook("not-a-secret"),false);
});
test("bot only answers commands in a private chat with its own mini app",()=>{
 const valid=tusnyaBotReply({message:{chat:{id:123,type:"private"},text:"/start"}});
 assert.equal(valid.method,"sendMessage");
 assert.equal(valid.reply_markup.inline_keyboard[0][0].web_app.url,TUSNYA_URL);
 assert.deepEqual(tusnyaBotReply({message:{chat:{id:123,type:"group"},text:"/start"}}),{});
 assert.deepEqual(tusnyaBotReply({message:{chat:{id:123,type:"private"},text:"random"}}),{});
});
