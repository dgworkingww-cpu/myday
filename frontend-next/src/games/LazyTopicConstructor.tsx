import {useEffect,useState,type ComponentProps} from "react";
import TopicConstructor from "./TopicConstructor";
import {activeTopicCatalog} from "./lazy-topic-catalog";
import type {TopicCard} from "./topics-v15/party-topic-engine.ts";

type Props=Omit<ComponentProps<typeof TopicConstructor>,"catalog">;
/** Keep the enclosing game and its navigation mounted while the bank loads.
 * The constructor itself mounts only with the exact catalog, so saved history,
 * presets, age consent and strict topic counts never see an empty/stock bank. */
export default function LazyTopicConstructor(props:Props){return <CatalogForGame key={props.game} {...props}/>;}
function CatalogForGame(props:Props){
 const {game}=props;
 const [catalog,setCatalog]=useState<readonly TopicCard[]|undefined>(()=>activeTopicCatalog.peek(game));
 const [error,setError]=useState(false),[attempt,setAttempt]=useState(0);
 useEffect(()=>{
  if(catalog!==undefined)return;
  let active=true;
  activeTopicCatalog.load(game).then(cards=>{if(active)setCatalog(cards);},()=>{if(active)setError(true);});
  return ()=>{active=false;};
 },[game,catalog,attempt]);
 if(catalog!==undefined)return <TopicConstructor {...props} catalog={catalog}/>;
 return <section className="tc" aria-label="Конструктор тем"><div className="tc-panel" aria-busy={!error}>
  <strong>Конструктор тем</strong>{error?<><p role="alert">Не удалось загрузить колоду. Проверь подключение. Обычная колода по-прежнему доступна.</p><button type="button" onClick={()=>{setError(false);setAttempt(n=>n+1);}}>Повторить загрузку</button><button type="button" onClick={()=>window.location.reload()}>Перезагрузить приложение</button></>:<p role="status">Загружаем твою колоду…</p>}
 </div></section>;
}
