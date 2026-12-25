import {useEveningRoster} from "./EveningRosterContext";
import {useState} from "react";
import {Check,Users,Plus,X,ChevronDown} from "lucide-react";
import {clearCompany,nextPlayerName,normalizeCompany,readCompany,rosterForGame,saveCompany,splitCompany} from "./sessionRoster";
import "./company-panel.css";
export function CompanyNames({names,onChange,min=2}:{names:string[];onChange:(names:string[])=>void;min?:number}){
 const locked=useEveningRoster();
 return <div className="company-editor"><div className="company-count"><strong>Игроки</strong><span>{names.length}/10</span></div>
  {names.map((n,i)=><div className="company-name" key={i}><span aria-hidden="true">{i+1}</span><input aria-label={"Имя игрока "+(i+1)} maxLength={24} autoComplete="off" value={n} readOnly={!!locked} onChange={e=>{if(!locked)onChange(names.map((x,j)=>j===i?e.target.value:x));}}/>{!locked&&names.length>min&&<button type="button" aria-label={"Удалить игрока "+(i+1)} onClick={()=>onChange(names.filter((_,j)=>i!==j))}><X size={17}/></button>}</div>)}
  {!locked&&names.length<10&&<button type="button" className="company-action" onClick={()=>onChange([...names,nextPlayerName(names)])}><Plus size={16}/>Добавить игрока</button>}
 </div>;
}
export function TeamCompany({names,onChange,count,min=2}:{names:string[];onChange:(names:string[])=>void;count:number;min?:number}){
 const locked=useEveningRoster(),valid=normalizeCompany(names),groups=splitCompany(names,count);
 return <details className="company-panel company-teams"><summary><Users size={20}/><span><strong>Компания</strong><small>{names.length} игроков · {locked?"Состав зафиксирован":"Поменять состав"}</small></span><ChevronDown size={18}/></summary>
  <CompanyNames names={names} onChange={onChange} min={min}/>
  {!valid&&<p role="status">Введите разные непустые имена.</p>}
  {valid&&<div className="company-team-list">{groups.map((team,i)=><p key={i}><b>Команда {i+1}:</b> {team.join(", ")||"—"}</p>)}</div>}
 </details>;
}
export default function CompanyPanel(){
 const [saved,setSaved]=useState(readCompany),[names,setNames]=useState(()=>rosterForGame(2,3)),[open,setOpen]=useState(false),[confirmForget,setConfirmForget]=useState(false);
 const close=()=>{setOpen(false);setConfirmForget(false);};
 const freshNames=()=>["Игрок 1","Игрок 2","Игрок 3"];
 const valid=normalizeCompany(names);
 return <section className="company-panel" aria-label="Моя компания">
  <button type="button" className="company-heading" aria-expanded={open} onClick={()=>{if(open){close();return;}const actual=readCompany();setSaved(actual);setNames(actual?[...actual]:freshNames());setOpen(true);}}><Users size={23}/><span><strong>Моя компания</strong><small>{saved?saved.join(" · "):"Добавь игроков один раз для всех игр"}</small></span><ChevronDown size={19}/></button>
  {open&&<div className="company-body"><p>Состав запоминается после нажатия «Сохранить компанию». Онлайн-комнаты и сохранённые партии не меняются.</p><CompanyNames names={names} onChange={setNames}/>
   {!valid&&<p role="status">Введите разные непустые имена.</p>}
   <button type="button" className="company-save" disabled={!valid} onClick={()=>{if(valid&&saveCompany(valid)){setSaved(valid);close();}}}><Check size={18}/>Сохранить компанию</button>
   {saved&&<><button type="button" className="company-action" onClick={()=>{setNames(freshNames());setConfirmForget(false);}}>Новая компания</button><button type="button" className="company-action" onClick={()=>setConfirmForget(true)}>Удалить сохранённый состав</button>{confirmForget&&<div className="company-forget" role="group" aria-label="Подтверждение удаления"><p>Удалить имена с этого устройства? Сохранённые партии и комнаты не изменятся.</p><button type="button" className="company-action" onClick={()=>{clearCompany();setSaved(null);setNames(freshNames());setConfirmForget(false);}}>Да, удалить имена</button><button type="button" className="company-action" onClick={()=>setConfirmForget(false)}>Не удалять</button></div>}</>}
   <button type="button" className="company-action" onClick={close}>Отмена</button>
  </div>}
 </section>;
}
