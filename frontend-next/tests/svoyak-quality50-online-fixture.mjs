import {create,apply,view} from '../../supabase/functions/myday-svoyak/engine.ts';
import {parseArenaRules} from '../../supabase/functions/myday-svoyak/rules.ts';
import {arenaDeck} from '../../supabase/functions/myday-svoyak/arena.ts';
const now=1600000,host='100001',guest='100002',rules={...parseArenaRules({size:3}),pack:'mix',context24:'party',themes24:[],topics:[],catalog:50,artwork:true,variety:true,twists:false};
const [seed,cell]=({photo:[53,10],meme:[19,10],video:[11,5],i113:[1,5]})[process.env.MODE??'photo'];if(!['photo','video'].includes(process.env.MODE)){rules.pack='stream';rules.context24='memes';}const deck=arenaDeck(seed,0,rules);let room=create(host,'Тест',3,1,rules,seed);
function act(actor,type,extra={},time=now){const r=apply(room,actor,{type,round:0,...extra},deck,time);if(r.error)throw Error(r.error);room=r.room;}
act(guest,'join',{name:'Гость'});act(host,'start');act(host,'pick',{cell});
const reading=view(room,deck,host,'ABC234',1,now);
act(host,'read-done',{cell});const ready=view(room,deck,host,'ABC234',2,now);
act(host,'buzz',{cell,window:1},now+1000);const answer=view(room,deck,host,'ABC234',3,now+1000);
const correct=deck.rounds[Math.floor(cell/5)].cells[cell%5].correct;act(host,'answer',{cell,window:1,choice:correct},now+2000);const reveal=view(room,deck,host,'ABC234',4,now+2000);
act(host,'next',{},now+3000);const board=view(room,deck,host,'ABC234',5,now+3000);
console.log(JSON.stringify({reading,ready,answer,reveal,board,correct}));
