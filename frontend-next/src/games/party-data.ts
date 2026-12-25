import {reviewOrdinaryV55P} from "./editorial-ordinary-v55-p.ts";
import {reviewOrdinaryV53O} from "./editorial-ordinary-v53-o.ts";
import {reviewOrdinaryV53N} from "./editorial-ordinary-v53-n.ts";
import {reviewOrdinaryV52M} from "./editorial-ordinary-v52-m.ts";
import {reviewOrdinaryV50L} from "./editorial-ordinary-v50-l.ts";
import {reviewOrdinaryV47K} from "./editorial-ordinary-v47-k.ts";
import {reviewOrdinaryV46J} from "./editorial-ordinary-v46-j.ts";
import {reviewOrdinaryV45} from "./editorial-ordinary-v45.ts";
import {reviewOrdinaryV44} from "./editorial-ordinary-v44.ts";
import {reviewOrdinaryV43} from "./editorial-ordinary-v43.ts";
import {reviewOrdinaryV39 as priorOrdinaryV39} from "./editorial-ordinary-v39.ts";
const reviewOrdinaryV39=<T>(g:string,m:string,c:readonly T[]):T[]=>reviewOrdinaryV55P(g,m,reviewOrdinaryV53O(g,m,reviewOrdinaryV53N(g,m,reviewOrdinaryV52M(g,m,reviewOrdinaryV50L(g,m,reviewOrdinaryV47K(g,m,reviewOrdinaryV46J(g,m,reviewOrdinaryV45(g,m,reviewOrdinaryV44(g,m,reviewOrdinaryV43(g,m,priorOrdinaryV39(g,m,c)))))))))));
import {reviewLatestStock as reviewPriorStock} from "./editorial-stock-v49.ts";
import {reviewPartyV21} from "./editorial-party-v21.ts";
import {reviewV54Local} from "./editorial-stock-v54-local.ts";
const reviewLatestStock=<T>(game:string,mood:string,cards:readonly T[]):T[]=>reviewOrdinaryV39(game,mood,reviewV54Local(game,mood,reviewPartyV21(game,mood,reviewPriorStock(game,mood,cards))));
import {reviewRemainingStock} from "./editorial-local-remaining-v25.ts";
import {refineOrdinaryV25} from "./editorial-local-v25.ts";
import {refineCategory} from "./category-refine-v14.ts";
import {spicy14} from "./spicy-v14.ts";
import {refineOrdinary} from "./ordinary-refine-v13.ts";
// Original TOZ-inspired TUSNYA v12 decks. No copied cards or historical bank mutation.
import {holidayDecks,quickCharades} from "./holiday-data.ts";
import {rewriteA} from "./party-rewrite-v12-a.ts";
import {rewriteB} from "./party-rewrite-v12-b.ts";
import {rewriteC} from "./party-rewrite-v12-c.ts";
export type PartyGame='spy'|'charades'|'who'|'truth'|'five'|'alias'|'never'|'lie';
export type Mood='party'|'memes'|'smart'|'spicy'|'mix'|'holiday';
type TextKind='charades'|'who'|'truth'|'dare'|'five'|'never'|'lie';
type Group<T>=Record<Exclude<Mood,'mix'|'holiday'>,readonly T[]>;
type AliasCard={word:string;forbidden:string[]};
const refineGroup=<T>(g:Group<T>):Group<T>=>({party:refineCategory(refineOrdinary(g.party)),memes:refineCategory(refineOrdinary(g.memes)),smart:refineCategory(refineOrdinary(g.smart)),spicy:refineOrdinary(g.spicy)});
const text:Record<TextKind,Group<string>>={charades:{...quickCharades,spicy:spicy14.charades},who:{...refineGroup(rewriteC.who),spicy:spicy14.who},truth:{...refineGroup(rewriteA.truth),spicy:spicy14.truth},dare:{...refineGroup(rewriteA.dare),spicy:spicy14.dare},five:{...refineGroup(rewriteB.five),spicy:spicy14.five},never:{...refineGroup(rewriteA.never),spicy:spicy14.never},lie:{...refineGroup(rewriteA.lie),spicy:spicy14.lie}};
const aliases:Group<AliasCard>={...refineGroup(rewriteB.alias),spicy:spicy14.alias};
const places:Group<readonly string[]>={...refineGroup(rewriteC.spy),spicy:spicy14.spy};
export const spyPlaces=places.party;
export const charadePrompts=refineOrdinaryV25("charades","party",text.charades.party);
export const whoPrompts=refineOrdinaryV25("who","party",text.who.party);
export const truthPrompts=refineOrdinaryV25("truth","party",text.truth.party);
export const darePrompts=refineOrdinaryV25("dare","party",text.dare.party);
export const fivePrompts=text.five.party;
export const aliasPrompts=aliases.party;
export const neverPrompts=refineOrdinaryV25("never","party",text.never.party);
export const liePrompts=text.lie.party;
export function shuffleParty<T>(items:readonly T[],random=Math.random):T[]{
 const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;
}
export function normalizePlayers(values:readonly string[]):string[]|undefined{
 const names=values.map(n=>n.trim().slice(0,24));if(names.length<3||names.length>10||names.some(n=>!n)||new Set(names.map(n=>n.toLocaleLowerCase("ru"))).size!==names.length)return;
 return names;
}
export function spyDeal(players:readonly string[],previous?:string,random=Math.random,mood:Mood="party"){
 const options=moodSpyPlaces(mood).filter(p=>p[0]!==previous);
 const place=options[Math.floor(random()*options.length)];
 const spy=Math.floor(random()*players.length),roles=shuffleParty(place.slice(1),random);
 return {place:place[0],spy,roles:players.map((_,i)=>i===spy?"Шпион":roles[i%roles.length])};
}
export function voteLeaders(votes:readonly number[],count:number){
 const scores=Array.from({length:count},()=>0);
 for(const v of votes)if(v>=0&&v<count&&Number.isInteger(v))scores[v]++;
 const high=Math.max(0,...scores);return {scores,winners:high?scores.map((n,i)=>n===high?i:-1).filter(i=>i>=0):[]};
}


export function validStatements(statements:readonly string[],lie:number){
 const words=statements.map(x=>x.trim().toLocaleLowerCase("ru"));
 return words.length===3&&words.every(Boolean)&&new Set(words).size===3&&Number.isInteger(lie)&&lie>=0&&lie<3;
}
export function scoreLie(votes:readonly number[],lie:number,author:number){
 return votes.map((v,i)=>i===author?votes.filter((other,j)=>j!==author&&other>=0&&other!==lie).length:v===lie?1:0);
}


export function moodPrompts(kind:TextKind,mood?:Mood):readonly string[];
export function moodPrompts(kind:'alias',mood?:Mood):readonly AliasCard[];
export function moodPrompts(kind:TextKind|'alias',mood:Mood='party'):readonly string[]|readonly AliasCard[]{
 if(mood==='holiday')return kind==='alias'?reviewLatestStock(kind,mood,reviewRemainingStock(kind,holidayDecks[kind])):reviewLatestStock(kind,mood,reviewRemainingStock(kind,refineOrdinaryV25(kind,mood,holidayDecks[kind])));
 if(kind==='alias')return reviewLatestStock(kind,mood,reviewRemainingStock(kind,mood==='mix'?[...aliases.party,...aliases.memes,...aliases.smart]:aliases[mood]));
 const group=text[kind];return reviewLatestStock(kind,mood,reviewRemainingStock(kind,mood==='mix'?[...refineOrdinaryV25(kind,'party',group.party),...refineOrdinaryV25(kind,'memes',group.memes),...refineOrdinaryV25(kind,'smart',group.smart)]:refineOrdinaryV25(kind,mood,group[mood])));
}
export function moodSpyPlaces(mood:Mood='party'):readonly (readonly string[])[]{
 if(mood==='holiday')return reviewLatestStock('spy',mood,reviewRemainingStock('spy',holidayDecks.spy));
 return reviewLatestStock('spy',mood,reviewRemainingStock('spy',mood==='mix'?[...places.party,...places.memes,...places.smart]:places[mood]));
}
