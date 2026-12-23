import test from "node:test";
import assert from "node:assert/strict";
import {gameBrand,gameBot,gameKey,inviteText,tusnyaOnlineKey} from "../src/games/game-brand.ts";
test("MyDay defaults remain unchanged; Tusnya isolates storage and uses the new bot",()=>{
 assert.equal(gameKey("old"),"old");assert.equal(gameBot(),"MYDAY20_BOT");assert.match(inviteText("ABC234"),/MyDay/);
 global.window={TUSNYA_APP:true};
 try{
  assert.equal(gameBrand(),"ТУСНЯ");assert.equal(gameBot(),"TYSNYABOT");
  assert.equal(gameKey("old"),"tusnya:old");assert.equal(tusnyaOnlineKey(123),"tusnya:svoyak-online:user:123");
  assert.match(inviteText("ABC234"),/TYSNYABOT/);assert.doesNotMatch(inviteText("ABC234"),/MyDay|MYDAY20/);
 }finally{delete global.window;}
});
