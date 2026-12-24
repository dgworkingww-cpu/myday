import {pool41,availableThemeNames41} from '../../supabase/functions/myday-svoyak/bank/editorial-41.ts';
import {arenaDeck} from '../../supabase/functions/myday-svoyak/arena.ts';
import {create,apply,view} from '../../supabase/functions/myday-svoyak/engine.ts';
import {parseArenaRules} from '../../supabase/functions/myday-svoyak/rules.ts';
const holiday=process.env.Q41_HOLIDAY==='1',now=1600000,host='100001',guest='100002',target=holiday?'Хочу на Тайного Санту: декабрьские странности':'Декабрь: мемы из игр и не только',omitted='' ;
const themes=[];
const rules={...parseArenaRules({size:3,pack:holiday?'mix':'stream',context24:holiday?'holiday':'memes',themes24:themes},180),catalog:41,twists:false,typed:false,variety:true};
let seed=0,deck;for(;seed<100;seed++){deck=arenaDeck(seed,0,rules);if(deck.rounds.some(r=>r.name===target))break;}
if(seed>=100)throw Error('Missing selected topic');
const cell=deck.rounds.findIndex(r=>r.name===target)*5+(process.env.Q41_PHOTO==='1'?1:2);const correct=deck.rounds[Math.floor(cell/5)].cells[cell%5].correct;
let room=create(host,'Тест',3,1,rules,seed);
function act(actor,type,extra={},time=now){const r=apply(room,actor,{type,round:0,...extra},deck,time);if(r.error)throw Error(r.error);room=r.room;}
act(guest,'join',{name:'Гость'});act(host,'start');act(host,'pick',{cell});
const reading=view(room,deck,host,'ABC234',1,now);
act(host,'read-done',{cell});const ready=view(room,deck,host,'ABC234',2,now);
act(host,'buzz',{cell,window:1},now+1000);const answer=view(room,deck,host,'ABC234',3,now+1000);
act(host,'answer',{cell,window:1,choice:correct},now+2000);const reveal=view(room,deck,host,'ABC234',4,now+2000);
console.log(JSON.stringify({reading,ready,answer,reveal,correct,selected:themes,omitted,target}));
