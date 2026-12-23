import test from "node:test";
import assert from "node:assert/strict";
import {companyKey,normalizeCompany,readCompany,saveCompany,clearCompany,nextPlayerName,rosterForGame,splitCompany,companyTeamNames} from "../src/games/sessionRoster.ts";
const storage=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}};
globalThis.localStorage=storage();globalThis.sessionStorage=storage();
globalThis.window={TUSNYA_APP:true,Telegram:{WebApp:{initDataUnsafe:{user:{id:123}}}}};
function profile(id){window.Telegram.WebApp.initDataUnsafe=id?{user:{id}}:{}}
test("normalize names, reject duplicates incl NFC equivalents, bounds, and preserve case",()=>{
 assert.deepEqual(normalizeCompany([" Дима ","Вася"]),["Дима","Вася"]);
 assert.equal(normalizeCompany(["Дима"," дима "]),null);
 assert.equal(normalizeCompany(["й","й"]),null);
 assert.equal(normalizeCompany([""]),null);assert.equal(normalizeCompany(Array(11).fill("a")),null);
 assert.equal(normalizeCompany(["x".repeat(25),"x".repeat(24)+"y"]),null);
 assert.equal(nextPlayerName(["Игрок 1","игрок 2","Игрок 4"]),"Игрок 3");
});
test("shared roster is user scoped, guest session scoped and never touches match keys",()=>{
 localStorage.setItem("tusnya:svoyak","saved");
 assert.equal(saveCompany(["Дима","Вась"]),true);
 assert.deepEqual(readCompany(),["Дима","Вась"]);
 assert.equal(localStorage.getItem(companyKey(123)),JSON.stringify(["Дима","Вась"]));
 assert.deepEqual(rosterForGame(3,3),["Дима","Вась","Игрок 1"]);
 assert.deepEqual(readCompany(),["Дима","Вась"]);
 profile(456);assert.equal(readCompany(),null);saveCompany(["A","B"]);
 profile(0);assert.equal(readCompany(),null);saveCompany(["Guest One","Guest Two"]);
 assert.equal(localStorage.getItem(companyKey()),null);
 assert.equal(sessionStorage.getItem(companyKey()),JSON.stringify(["Guest One","Guest Two"]));
 profile(123);clearCompany();assert.equal(readCompany(),null);
 assert.equal(localStorage.getItem("tusnya:svoyak"),"saved");
 profile(456);assert.deepEqual(readCompany(),["A","B"]);clearCompany();
});
test("MyDay never reads or writes Tusnya company; corrupted and unavailable storage are safe",()=>{
 profile(123);localStorage.setItem(companyKey(123),"bad json");
 assert.equal(readCompany(),null);assert.equal(saveCompany(["A","A"]),false);
 window.TUSNYA_APP=false;assert.equal(readCompany(),null);assert.equal(saveCompany(["A","B"]),false);assert.equal(localStorage.getItem(companyKey(123)),"bad json");
 window.TUSNYA_APP=true;
 const original=globalThis.localStorage;globalThis.localStorage={getItem(){throw Error()},setItem(){throw Error()},removeItem(){throw Error()}};
 assert.equal(saveCompany(["Аня","Лена"]),true);assert.deepEqual(readCompany(),["Аня","Лена"]);clearCompany();assert.equal(readCompany(),null);
 globalThis.localStorage=original;
});
test("two to four teams preserve all 10 people, unique bounded labels, no mutation",()=>{
 const names=["Дима","Вась","Лена","Саша","Оля","Ира","Коля","Иван","Маша","Женя"];
 for(const count of [2,3,4]){
  const groups=splitCompany(names,count);assert.equal(groups.length,count);assert.deepEqual([...groups.flat()].sort(),[...names].sort());
  const labels=companyTeamNames(names,count);assert.equal(labels.length,count);assert.ok(labels.every(n=>n.length<=22));assert.equal(new Set(labels).size,count);
 }
 assert.deepEqual(companyTeamNames(names.slice(0,4),4),names.slice(0,4));
 const colliding=companyTeamNames(["Б".repeat(23)+"А","Б".repeat(23)+"В"],2);assert.equal(new Set(colliding).size,2);assert.ok(colliding.every(n=>n.length<=22));
});
