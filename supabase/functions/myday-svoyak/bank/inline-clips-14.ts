import {inlineVideos14} from "./inline-videos-14.ts";
import type {Question} from "../engine.ts";

type Entry = {tier:number;q:Question};
type Variant = "original"|"reverse"|"8bit"|"slow"|"fast";
type Clip = readonly [file:string,prompt:string,title:string,distractor1:string,distractor2:string,distractor3:string,isrc:string,variant:Variant,edit:string];
const comedy:readonly Clip[]=[
 ["ma1400","У этого саунда вайб лифта. Как он называется?","Local Forecast — Elevator","Investigations","Merry Go","Amazing Plan","USUAN1300012","original","обычный фрагмент"],
 ["ma1419","Музыка для режима «Шерлок на минималках». Какой трек?","Investigations","Carefree","Bit Quest","Bumbly March","USUAN1100646","original","обычный фрагмент"],
 ["ma1438","Что за марш включили задом наперёд?","Bumbly March","Fluffing a Duck","Local Forecast — Elevator","Sneaky Snitch","USUAN1100425","reverse","реверс"],
 ["ma1457","Какой весёлый трек замедлили?","Merry Go","Amazing Plan","Carefree","Scheming Weasel","USUAN1100731","slow","замедление"],
 ["ma1476","Что за комедийный саунд ускорили?","Amazing Plan","Bumbly March","Hyperfun","Investigations","USUAN1100737","fast","ускорение"],
];
const pixel:readonly Clip[]=[
 ["ma1495","Угадай оригинальный 8-битный саунд: босс на подходе!","8bit Dungeon Boss","8bit Dungeon Level","Itty Bitty 8 Bit","Bit Shift","USUAN1200067","original","оригинальная чиптюн-композиция"],
 ["ma1514","Звучит как новый уровень подземелья. Какой трек?","8bit Dungeon Level","8bit Dungeon Boss","Bit Quest","Bit Shift","USUAN1200066","original","оригинальная чиптюн-композиция"],
 ["ma1533","Что за саунд из мира старых приставок?","Itty Bitty 8 Bit","8bit Dungeon Level","Bit Shift","Bit Quest","USUAN1100764","original","оригинальная чиптюн-композиция"],
 ["ma1571","Как называется этот 8-битный трек?","Bit Shift","Bit Quest","Itty Bitty 8 Bit","8bit Dungeon Level","USUAN1600045","original","оригинальная чиптюн-композиция"],
 ["ma1628","Какой саунд включили на ускорении?","Hyperfun","Amazing Plan","Adventure Meme","Life of Riley","USUAN1400038","fast","ускорение"],
];
function audio(entries:readonly Clip[]):Entry[]{
  return entries.map(([file,prompt,title,a,b,c,id,variant,edit],i)=>({
    tier:i+1,q:{
      prompt, choices:[title,a,b,c],correct:0, explanation:title+" — Kevin MacLeod.",
      media:{kind:"audio",file:"media/"+file+".mp3",variant},
      credit:title+" — Kevin MacLeod (Incompetech); сокращено, "+edit+".",
      source:"https://incompetech.com/music/royalty-free/index.html?isrc="+id,
      license:"https://creativecommons.org/licenses/by/4.0/"
    }
  }));
}
export const inlineClips14:Record<string,readonly Entry[]>={
  "Комедийный саунд":audio(comedy),
  "Пиксельный саунд и ускорение":audio(pixel),
  ...inlineVideos14,
};
