import {NIGHT_CATALOG,type GameId,type NightReview} from './evening-plan.ts';
import type {EveningEvent} from './evening-events.ts';

export type EveningPostcard={played:number;skipped:number;minutes:number;players:number};
export const EVENING_POSTCARD_TITLE='Вечер ТУСНИ';
const games=new Map(NIGHT_CATALOG.map(g=>[g.id,g.title]));
export function eveningReport(events:readonly EveningEvent[],roster:readonly string[],feedback:readonly NightReview[]){
 // The conductor has one entry for each actual host-confirmed/declined game.
 // Do not infer completion, victories or time from opening a game.
 const actual=new Map<GameId,Extract<EveningEvent,{kind:'played'|'skipped'}>>();
 for(const e of events)if((e.kind==='played'||e.kind==='skipped')&&games.has(e.game)&&!actual.has(e.game)&&Number.isFinite(e.minutes)&&e.minutes>=0)actual.set(e.game,e);
 const timeline=[...actual.values()].map(e=>({game:e.game,title:games.get(e.game)!,played:e.kind==='played',minutes:e.minutes,reason:feedback.find(f=>f.game===e.game)?.result}));
 const nominations=new Set<string>(),missionMarks=new Set<string>();
 const tally=roster.map(player=>{let wins=0,missions=0;
  for(const e of events){
   if(e.kind==='nomination'&&e.player===player&&e.explicit===true&&e.category==='winner'&&actual.get(e.game)?.kind==='played'){
    const k=JSON.stringify([player,e.game]);if(!nominations.has(k)){nominations.add(k);wins++;}
   }
   if(e.kind==='mission'&&e.player===player&&e.completed===true){const k=JSON.stringify([player,e.mission]);if(!missionMarks.has(k)){missionMarks.add(k);missions++;}}
  }return {player,wins,missions};
 }).sort((a,b)=>b.wins-a.wins||b.missions-a.missions);
 const best=Math.max(0,...tally.map(p=>p.wins));
 const leaders=best>0?tally.filter(p=>p.wins===best).map(p=>p.player):[];
 // A deliberately allowlisted export: numbers only. No names, game IDs,
 // moods, answers, winners, ratings, mission text, dates, session IDs or sources.
 const postcard:EveningPostcard={played:timeline.filter(x=>x.played).length,skipped:timeline.filter(x=>!x.played).length,minutes:Math.round(timeline.reduce((n,x)=>n+x.minutes,0)),players:roster.length};
 return {timeline,tally,leaders,postcard};
}
export function postcardLabels(card:EveningPostcard){return [{value:String(card.played),label:'Сыграли'},{value:String(card.players),label:'В компании'},{value:String(card.minutes),label:'Минут по отметкам'},{value:String(card.skipped),label:'Пропустили'}];}
