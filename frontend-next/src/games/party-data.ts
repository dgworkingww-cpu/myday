// Original TOZ-inspired TUSNYA v12 decks. No copied cards or historical bank mutation.
import {rewriteA} from "./party-rewrite-v12-a.ts";
import {rewriteB} from "./party-rewrite-v12-b.ts";
import {rewriteC} from "./party-rewrite-v12-c.ts";
export type PartyGame='spy'|'charades'|'who'|'truth'|'five'|'alias'|'never'|'lie';
export type Mood='party'|'memes'|'smart'|'spicy'|'mix';
type TextKind='charades'|'who'|'truth'|'dare'|'five'|'never'|'lie';
type Group<T>=Record<Exclude<Mood,'mix'>,readonly T[]>;
type AliasCard={word:string;forbidden:string[]};
const text:Record<TextKind,Group<string>>={charades:rewriteB.charades,who:rewriteC.who,truth:rewriteA.truth,dare:rewriteA.dare,five:rewriteB.five,never:rewriteA.never,lie:rewriteA.lie};
const aliases:Group<AliasCard>=rewriteB.alias;
const places:Group<readonly string[]>=rewriteC.spy;
export const spyPlaces=places.party;
export const charadePrompts=text.charades.party;
export const whoPrompts=text.who.party;
export const truthPrompts=text.truth.party;
export const darePrompts=text.dare.party;
export const fivePrompts=text.five.party;
export const aliasPrompts=aliases.party;
export const neverPrompts=text.never.party;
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
 if(kind==='alias')return mood==='mix'?[...aliases.party,...aliases.memes,...aliases.smart]:aliases[mood];
 const group=text[kind];return mood==='mix'?[...group.party,...group.memes,...group.smart]:group[mood];
}
export function moodSpyPlaces(mood:Mood='party'):readonly (readonly string[])[]{
 return mood==='mix'?[...places.party,...places.memes,...places.smart]:places[mood];
}
