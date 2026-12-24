import {media30Batch5 as media26} from '../../supabase/functions/myday-svoyak/bank/media-30-batch5.ts';
import {create,apply,view} from '../../supabase/functions/myday-svoyak/engine.ts';
import {parseArenaRules} from '../../supabase/functions/myday-svoyak/rules.ts';
const now=1600000,host='100001',guest='100002',rules={...parseArenaRules({size:3,pack:'mix',context24:'party'}),catalog:28,twists:false,typed:false};
const deck={rounds:[...Object.entries(media26).filter(([name])=>name==="Minecraft: узнаёшь кадр?").map(([name,rows])=>({name,cells:rows.slice(0,5).map(x=>x.q)}))],final:Object.values(media26)[0][0].q};
let room=create(host,'Тест',3,1,rules,61);
function act(actor,type,extra={},time=now){const r=apply(room,actor,{type,round:0,...extra},deck,time);if(r.error)throw Error(r.error);room=r.room;}
act(guest,'join',{name:'Гость'});act(host,'start');act(host,'pick',{cell:0});
const reading=view(room,deck,host,'ABC234',1,now);
const spectator=view(room,deck,guest,'ABC234',1,now);
act(host,'read-done',{cell:0});const ready=view(room,deck,host,'ABC234',2,now);
act(host,'buzz',{cell:0,window:1},now+1000);const answer=view(room,deck,host,'ABC234',3,now+1000);
const correct=deck.rounds[0].cells[0].correct;act(host,'answer',{cell:0,window:1,choice:correct},now+2000);const reveal=view(room,deck,host,'ABC234',4,now+2000);
console.log(JSON.stringify({reading,spectator,ready,answer,reveal,correct}));
