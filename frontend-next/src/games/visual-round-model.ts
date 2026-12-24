import {VISUAL_THEMES,type VisualAssetId,type VisualChallenge} from "./visual-round-data.ts";
export type VisualPhase="study"|"answer"|"result"|"end";
export type VisualState={theme:string;seed:number;index:number;phase:VisualPhase;score:number;won:number;retry:number;loaded:VisualAssetId[];failed:VisualAssetId[];selected:VisualAssetId[];pairs:Partial<Record<VisualAssetId,string>>;active:VisualAssetId|null;region:number|null;words:string[];classification:Partial<Record<VisualAssetId,"photo"|"ai">>;outcome:"correct"|"wrong"|"skip"|null};
type Keyed={token:string};
export type VisualAction={type:"start";theme:string;seed:number}|({type:"load"|"error"|"choose";image:VisualAssetId}&Keyed)|({type:"pair";label:string}&Keyed)|({type:"region";region:number}&Keyed)|({type:"word";word:string}&Keyed)|({type:"classify";image:VisualAssetId;value:"photo"|"ai"}&Keyed)|({type:"retry"|"reset"|"memorize"|"submit"|"skip"|"next"}&Keyed);
export const visualTheme=(id:string)=>VISUAL_THEMES.find(t=>t.id===id);
export const visualQuestion=(s:VisualState):VisualChallenge|undefined=>visualTheme(s.theme)?.rounds[s.index];
export function visualToken(s:VisualState){return `${s.seed}:${s.theme}:${s.index}:${s.phase}:${s.retry}`;}
export function visualImages(q:VisualChallenge,s:VisualState){return s.phase==="study"?q.study??[]:q.images;}
export function visualReady(q:VisualChallenge,s:VisualState){return s.failed.length===0&&visualImages(q,s).every(id=>s.loaded.includes(id));}
const sameSet=(a:readonly string[],b:readonly string[])=>a.length===b.length&&a.every(x=>b.includes(x));
function scramble<T>(arr:readonly T[],seed:number):T[]{const list=[...arr];let x=seed>>>0;for(let i=list.length-1;i>0;i--){x=(Math.imul(x,1664525)+1013904223)>>>0;const j=x%(i+1);[list[i],list[j]]=[list[j],list[i]];}return list;}
export function visualOrder(q:VisualChallenge,s:VisualState){return scramble(visualImages(q,s),s.seed^Math.imul(s.index+1,0x9e3779b9)^(s.phase==="study"?2654435769:0));}
export function visualLabels(q:VisualChallenge,s:VisualState){return scramble(q.labels??[],s.seed^Math.imul(s.index+1,2246822519));}
export function visualWords(q:VisualChallenge,s:VisualState){return scramble(q.words??[],s.seed^Math.imul(s.index+1,3266489917));}
function blank(q:VisualChallenge){return {phase:(q.kind==="memory"?"study":"answer") as VisualPhase,retry:0,loaded:[],failed:[],selected:[],pairs:{},active:null,region:null,words:[],classification:{},outcome:null};}
export function startVisual(theme:string,seed:number):VisualState|null{const q=visualTheme(theme)?.rounds[0];return q?{theme,seed:seed>>>0,index:0,score:0,won:0,...blank(q),loaded:[],failed:[],selected:[]}:null;}
export function canSubmitVisual(q:VisualChallenge,s:VisualState){
 if(s.phase!=="answer"||!visualReady(q,s))return false;
 if(q.kind==="difference")return s.region!==null;
 if(q.kind==="assemble")return s.words.length===q.wordAnswer?.length;
 if(q.kind==="provenance")return q.images.every(id=>!!s.classification[id]);
 if(q.kind==="match")return q.images.every(id=>q.labels?.some(l=>l.id===s.pairs[id]))&&new Set(Object.values(s.pairs)).size===q.images.length;
 const needed=q.kind==="order"?q.images.length:q.kind==="multi"?q.correct.length:1;return s.selected.length===needed;
}
export function isVisualCorrect(q:VisualChallenge,s:VisualState){
 if(q.kind==="difference")return s.region===q.region;
 if(q.kind==="assemble")return s.words.length===q.wordAnswer?.length&&q.wordAnswer.every((word,i)=>word===s.words[i]);
 if(q.kind==="provenance")return q.images.every(id=>s.classification[id]===(q.ai?.includes(id)?"ai":"photo"));
 if(q.kind==="match")return q.labels?.every(l=>s.pairs[l.image]===l.id)===true;
 if(q.kind==="order")return s.selected.length===q.correct.length&&q.correct.every((id,i)=>s.selected[i]===id);
 return sameSet(s.selected,q.correct);
}
export function visualReducer(s:VisualState|null,a:VisualAction):VisualState|null{
 if(a.type==="start")return s&&s.phase!=="end"?s:startVisual(a.theme,a.seed)??s;
 if(!s||a.token!==visualToken(s))return s;const q=visualQuestion(s);if(!q)return s;
 if(a.type==="next"){
  if(s.phase!=="result")return s;
  const next=visualTheme(s.theme)?.rounds[s.index+1];return next?{...s,index:s.index+1,...blank(next),loaded:[],failed:[],selected:[]}:{...s,phase:"end"};
 }
 if(s.phase!=="study"&&s.phase!=="answer")return s;
 if(a.type==="load"||a.type==="error"){
  if(!visualImages(q,s).includes(a.image))return s;
  if(a.type==="load")return s.failed.includes(a.image)||s.loaded.includes(a.image)?s:{...s,loaded:[...s.loaded,a.image]};
  return s.failed.includes(a.image)?s:{...s,failed:[...s.failed,a.image],loaded:s.loaded.filter(id=>id!==a.image)};
 }
 if(a.type==="retry")return s.failed.length?{...s,retry:s.retry+1,loaded:[],failed:[],selected:[],pairs:{},active:null,region:null,words:[],classification:{}}:s;
 if(a.type==="skip")return {...s,phase:"result",outcome:"skip"};
 if(a.type==="memorize")return s.phase==="study"&&visualReady(q,s)?{...s,phase:"answer",loaded:[],failed:[]}:s;
 if(s.phase!=="answer"||!visualReady(q,s))return s;
 if(a.type==="reset")return {...s,selected:[],pairs:{},active:null,region:null,words:[],classification:{}};
 if(a.type==="region")return q.kind==="difference"&&Number.isInteger(a.region)&&a.region>=0&&a.region<=3?{...s,region:s.region===a.region?null:a.region}:s;
 if(a.type==="word")return q.kind==="assemble"&&q.words?.includes(a.word)?{...s,words:s.words.includes(a.word)?s.words.filter(w=>w!==a.word):s.words.length<(q.wordAnswer?.length??0)?[...s.words,a.word]:s.words}:s;
 if(a.type==="classify")return q.kind==="provenance"&&q.images.includes(a.image)&&(a.value==="photo"||a.value==="ai")?{...s,classification:{...s.classification,[a.image]:a.value}}:s;
 if(a.type==="choose"){
  if(!q.images.includes(a.image)||["difference","assemble","provenance"].includes(q.kind))return s;
  if(q.kind==="match")return {...s,active:s.active===a.image?null:a.image};
  if(q.kind==="order"||q.kind==="multi")return {...s,selected:s.selected.includes(a.image)?s.selected.filter(id=>id!==a.image):q.kind==="multi"&&s.selected.length>=q.correct.length?s.selected:[...s.selected,a.image]};
  return {...s,selected:s.selected.includes(a.image)?[]:[a.image]};
 }
 if(a.type==="pair"){
  if(q.kind!=="match"||!s.active||!q.labels?.some(l=>l.id===a.label))return s;
  const pairs={...s.pairs};for(const id of q.images)if(pairs[id]===a.label)delete pairs[id];pairs[s.active]=a.label;return {...s,pairs,active:null};
 }
 if(a.type==="submit"&&canSubmitVisual(q,s)){
  const correct=isVisualCorrect(q,s);return {...s,score:s.score+(correct?q.tier*100:0),won:s.won+Number(correct),phase:"result",outcome:correct?"correct":"wrong"};
 }
 return s;
}
