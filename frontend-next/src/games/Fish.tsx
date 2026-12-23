import { useState } from "react";
import CluePhoto from "./CluePhoto";
import { isTusnya } from "./game-brand";
import {illustratedFishLevels,illustratedFishKey} from "./fish-data";
import "./fish-photo.css";
import { ArrowLeft, ChevronRight, CircleHelp, Fish as FishIcon, RotateCcw, Undo2 } from "lucide-react";
type Puzzle={emoji:[string,string];from:[string,string];answer:string;detail:string};
const puzzles:Puzzle[]=[
 {emoji:["🐟","✏️"],from:["карп","пенал"],answer:"КАРПЕНАЛ",detail:"Первый в классе держит карандаши в аквариуме."},
 {emoji:["🔨","🐱"],from:["молоток","кот"],answer:"МОЛОТОКОТ",detail:"Стучал по миске в полшестого утра."},
 {emoji:["🥤","⚓"],from:["стакан","анкер"],answer:"СТАКАНКЕР",detail:"В стакане держится не только чай."},
 {emoji:["🐈","🔭"],from:["кот","телескоп"],answer:"КОТЕЛЕСКОП",detail:"Наблюдает за звёздами, но больше за голубями."},
 {emoji:["🐇","🥁"],from:["кролик","кастаньеты"],answer:"КРОЛИКАСТАНЬЕТЫ",detail:"Уши хлопают в такт."},
 {emoji:["🦈","💡"],from:["акула","лампа"],answer:"АКУЛАМПА",detail:"Свет под водой. Не трогай выключатель."},
 {emoji:["🎻","🐠"],from:["скрипка","камбала"],answer:"СКРИПКАМБАЛА",detail:"Устроилась в оркестр плашмя."},
 {emoji:["🦛","🥁"],from:["бегемот","том"],answer:"БЕГЕМОТОМ",detail:"Барабанил весом. Громче, чем ожидали."},
 {emoji:["🍈","🌲"],from:["дыня","ясень"],answer:"ДЫНЯСЕНЬ",detail:"Не сажать рядом с арбузом и тополем."},
 {emoji:["🧱","🦀"],from:["кирпич","членистоногое"],answer:"КИРПИЧЛЕНИСТОНОГОЕ",detail:"Краб на стройке устроился кладовщиком."},
];
const legacyLevels=puzzles.filter(p=>{
 const a=p.from[0].toUpperCase(),b=p.from[1].toUpperCase();
 for(let common=Math.min(a.length,b.length);common>0;common--)if(a.endsWith(b.slice(0,common)))return a+b.slice(common)===p.answer;
 return false;
});
const legacyKey="myday-word-fusion-v1";
function load(key:string,length:number){try{return Math.max(0,Math.min(length,Number(localStorage.getItem(key))||0))|0;}catch{return 0;}}
function deck(word:string,i:number){
 const a=Array.from(word+"ЖЦШ").map((letter,index)=>({letter,index}));
 let state=12341+i*997;
 for(let j=a.length-1;j>0;j--){state=(Math.imul(state,1664525)+1013904223)>>>0;const k=state%(j+1);[a[j],a[k]]=[a[k],a[j]];}
 return a;
}
export default function Fish({onBack}:{onBack:()=>void}){
 const photoMode=isTusnya();
 const levels=photoMode?illustratedFishLevels:legacyLevels,key=photoMode?illustratedFishKey:legacyKey;
 const [level,setLevel]=useState(()=>load(key,levels.length)),[chosen,setChosen]=useState<number[]>([]),[hint,setHint]=useState(false),[checked,setChecked]=useState(false);
 const item=levels[level];
 const letters=item?deck(item.answer,level):[];
 const value=chosen.map(i=>letters.find(t=>t.index===i)?.letter).join("");
 const won=checked&&value===item?.answer;
 const move=(n:number)=>{setLevel(n);setChecked(false);setChosen([]);setHint(false);try{localStorage.setItem(key,String(n));}catch{/* optional */}};
 return <section className="games-zone sv-studio">
  <button type="button" className="game-back" onClick={onBack}><ArrowLeft size={17}/>К «Свояку»</button>
  <article className={"game-card online-room arena-fish"+(photoMode?" arena-fish-photo":"")}>
   <div className="studio-banner"><span><FishIcon size={16}/> СКЛЕЙКА</span><strong>{Math.min(level+1,levels.length)} / {levels.length}</strong></div>
   <h2>{item?"Шлакоблокунь":"Все гибриды найдены"}</h2>
   {!item?<button type="button" className="game-primary" onClick={()=>move(0)}><RotateCcw size={17}/> Играть заново</button>:<>
    {"photo" in item?<CluePhoto key={item.photo} file={item.photo} alt={item.alt}/>:<div className="arena-rebus"><span>{item.emoji[0]}</span><span>{item.emoji[1]}</span><b>+</b></div>}
    <p>{photoMode?"Найди два образа в одном существе. Собери их названия в одно слово, общий стык напиши один раз.":"Собери одно слово. Одинаковую часть на стыке напиши один раз."}</p>
    <div className="fish-slots" aria-label="Собранное слово">{Array.from(item.answer).map((_,i)=><span key={i}>{value[i]??"·"}</span>)}</div>
    {!won&&<div className="fish-letters" aria-label="Буквы">{letters.map(t=><button type="button" key={t.index} disabled={chosen.includes(t.index)||chosen.length===item.answer.length} onClick={()=>{setChosen(prev=>[...prev,t.index]);setChecked(false);}}>{t.letter}</button>)}</div>}
    {checked&&!won&&<p role="status">Не склеилось. Убери последнюю букву или начни заново.</p>}
    {hint&&!won&&<div className="game-explanation"><p>Исходные слова: <strong>{item.from.join(" + ")}</strong></p></div>}
    {won?<><div className="game-explanation"><strong>{item.answer}</strong>{photoMode&&<p>{item.from.join(" + ")}</p>}<p>{item.detail}</p></div><button type="button" className="game-primary" onClick={()=>move(level+1)}>Следующая склейка <ChevronRight size={17}/></button></>:<>
     <button type="button" className="game-primary" disabled={value.length!==item.answer.length} onClick={()=>setChecked(true)}>Проверить слово</button>
     <div className="fish-tools"><button type="button" className="game-ghost" onClick={()=>{setChosen(prev=>prev.slice(0,-1));setChecked(false);}} disabled={!chosen.length}><Undo2 size={16}/> Убрать</button><button type="button" className="game-ghost" onClick={()=>{setChosen([]);setChecked(false);}} disabled={!chosen.length}>Сброс</button><button type="button" className="game-ghost" onClick={()=>setHint(x=>!x)} aria-expanded={hint}><CircleHelp size={16}/> Подсказка</button></div>
    </>}
    <a className="fish-reference" href="https://slovomut.ru/pravila" target="_blank" rel="noreferrer">По мотивам «Шлакоблокуня» · правила оригинала</a>
   </>}
  </article>
 </section>;
}
