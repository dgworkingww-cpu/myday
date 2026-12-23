import test from "node:test";
import assert from "node:assert/strict";
import {inviteGames,invitePayload,parseLobbyInvite,inviteLink,inviteAppUrl} from "../../supabase/functions/myday-svoyak/invite.ts";
import {tusnyaBotReply,TUSNYA_URL} from "../../supabase/functions/myday-svoyak/tusnya.ts";
const reply=text=>tusnyaBotReply({message:{chat:{id:123,type:"private"},text}});
test("all six invitation links roundtrip bot start, Web App routing and code",()=>{
 for(const game of inviteGames){
  const payload=invitePayload(game,"AB2345");
  assert.deepEqual(parseLobbyInvite(payload),{game,code:"AB2345"});
  const link=new URL(inviteLink(game,"AB2345"));
  assert.equal(link.origin,"https://t.me");
  assert.equal(link.pathname,"/TYSNYABOT");
  assert.equal(link.searchParams.get("start"),payload);
  const result=reply("/start "+payload);
  const url=new URL(result.reply_markup.inline_keyboard[0][0].web_app.url);
  assert.equal(url.origin,new URL(TUSNYA_URL).origin);
  assert.equal(url.searchParams.get("v"),new URL(TUSNYA_URL).searchParams.get("v"));
  assert.deepEqual(parseLobbyInvite(url.searchParams.get("invite")),{game,code:"AB2345"});
  assert.equal(url.searchParams.has("initData"),false);
 }
});
test("reject malformed payloads; standard /start and unrelated data remain normal",()=>{
 for(const value of [null,undefined,"","join_who_AB234I","join_unknown_AB2345","join_who_ABC","join_spy_AB2345?admin=1","join_spy_ab2345","join_spy_AB2345 extra"]){
  assert.equal(parseLobbyInvite(value),undefined);
  assert.equal(reply("/start "+value).reply_markup.inline_keyboard[0][0].web_app.url,TUSNYA_URL);
 }
 assert.equal(inviteLink("who","../../"),undefined);
 assert.equal(inviteAppUrl(TUSNYA_URL,"bad"),TUSNYA_URL);
 assert.equal(reply("/start").reply_markup.inline_keyboard[0][0].web_app.url,TUSNYA_URL);
 assert.equal(reply("/help").reply_markup.inline_keyboard[0][0].web_app.url,TUSNYA_URL);
 assert.deepEqual(tusnyaBotReply({message:{chat:{id:123,type:"group"},text:"/start join_spy_AB2345"}}),{});
});
