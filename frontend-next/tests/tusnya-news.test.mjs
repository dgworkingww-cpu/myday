import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {tusnyaBotReply,TUSNYA_NEWS,TUSNYA_URL} from '../../supabase/functions/myday-svoyak/tusnya.ts';
const reply=(text,type='private')=>tusnyaBotReply({message:{chat:{id:123,type},text}});
test('current release post includes generated photo, changes and app button',()=>{
 for(const c of ['/start','/news','/updates','/news@TYSNYABOT']){
  const r=reply(c);assert.equal(r.method,'sendPhoto');assert.equal(r.chat_id,123);assert.equal(r.photo,TUSNYA_NEWS.photo);assert.equal(r.caption,TUSNYA_NEWS.caption);assert.ok(r.caption.length<=1024);assert.match(r.caption,/ЗАПАС ДЛЯ НОВЫХ ИГР/iu);assert.equal(r.reply_markup.inline_keyboard[0][0].web_app.url,TUSNYA_URL);
 }
 assert.match(TUSNYA_URL,/v=scale49$/);assert.match(TUSNYA_NEWS.photo,/fb33114afec7037d8a632c09c349bf3da2d805b8.*scale-v49.jpg$/);for(const text of ['4,94 до 3,16 МБ','18 исторических наборов','Прежние игровые комнаты','не добавлялись и не удалялись'])assert.ok(TUSNYA_NEWS.caption.includes(text));
 const jpg=readFileSync(new URL('../public/tusnya/news/scale-v49.jpg',import.meta.url));assert.ok(jpg.length<10_000_000);assert.equal(jpg[0],255);assert.equal(jpg[1],216);
});
test('news is user requested, private, and keeps game invite separate',()=>{
 assert.deepEqual(reply('/news','group'),{});assert.deepEqual(reply('новости'),{});
 assert.equal(reply('/start join_spy_AB2345').method,'sendMessage');assert.equal(reply('/help').method,'sendMessage');assert.equal(reply('/games').method,'sendMessage');
});
