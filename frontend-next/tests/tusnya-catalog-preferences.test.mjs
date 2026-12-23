import test from "node:test";
import assert from "node:assert/strict";
import {catalogKeys,normalizeCatalogPrefs,catalogOpen,catalogFavorite,catalogSort,catalogSearch,catalogPreferenceKey} from "../src/games/catalog-preferences.ts";
test("catalog contains exactly 20 distinct game ids",()=>assert.equal(new Set(catalogKeys).size,20));
test("last opened comes first, no duplicates, and filters preserve order",()=>{
 let p=normalizeCatalogPrefs({recent:["wrong","wrong","nope"],favorites:["spy"]});
 p=catalogOpen(p,"court");p=catalogOpen(p,"wrong");
 assert.deepEqual(p.recent,["wrong","court"]);
 assert.deepEqual(catalogSort(["court","spy","wrong","spy"],p.recent),["wrong","court","spy"]);
 assert.deepEqual(catalogSort(["court","spy"],p.recent),["court","spy"]);
});
test("favorites toggle without influencing recent",()=>{
 const p={recent:["spy"],favorites:[]};
 const q=catalogFavorite(p,"court");
 assert.deepEqual(q,{recent:["spy"],favorites:["court"]});
 assert.deepEqual(catalogFavorite(q,"court"),p);
 assert.equal(catalogFavorite(p,"invalid"),p);
});
test("search is case and ё insensitive; per-user keys isolated",()=>{
 assert.ok(catalogSearch("Ёлка Красный флаг","елка ФЛАГ"));
 assert.ok(!catalogSearch("Красный флаг","мем баттл"));
 assert.notEqual(catalogPreferenceKey(1),catalogPreferenceKey(2));
 assert.notEqual(catalogPreferenceKey(),catalogPreferenceKey(1));
});
test("auto-sort switch is stable and favorites always pinned",()=>{
 const keys=["svoyak","spy","court","wrong"],recent=["wrong","court"];
 assert.deepEqual(catalogSort(keys,recent,["spy"],true),["spy","wrong","court","svoyak"]);
 assert.deepEqual(catalogSort(keys,recent,["spy"],false),["spy","svoyak","court","wrong"]);
});
test("season preferences and last mood survive normalization",()=>{
 const p=normalizeCatalogPrefs({recent:["spy"],favorites:[],autoSort:false,seasonal:false,lastMood:"memes"});
 assert.equal(p.autoSort,false);assert.equal(p.seasonal,false);assert.equal(p.lastMood,"memes");
 assert.equal(catalogOpen(p,"court","holiday").lastMood,"holiday");
});
test("recommendation respects actual minimum and maximum player counts",async()=>{
 const {recommendGames}=await import("../src/games/catalog-preferences.ts");
 assert.ok(recommendGames(2,"short","any").every(id=>["flag","sync","identity","svoyak"].includes(id)));
 assert.ok(!recommendGames(8,"long","smart").includes("svoyak"));
});
