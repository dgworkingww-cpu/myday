import {captionPhotoAttribution} from "./caption-photo-attribution";
import {useEffect,useState} from 'react';
import type {CaptionView} from './hub-client';
import './caption-visual.css';
export default function HubCaptionPhoto({card,loaded,onLoaded}:{card:CaptionView;loaded:boolean|undefined;onLoaded:(ready:boolean|undefined)=>void}){
 const p=card.visual!.photo,[retry,setRetry]=useState(0);
 useEffect(()=>{onLoaded(undefined);},[p.id]);
 return <figure className="caption-scene hub-caption-photo">
 {loaded===false?<div className="caption-photo-error" role="alert"><strong>Кадр не загрузился</strong><p>Повтори загрузку. Фото не заменяется текстом.</p><button onClick={()=>{onLoaded(undefined);setRetry(v=>v+1)}}>Повторить загрузку</button></div>:<><img key={p.id+':'+retry} className="caption-photo" src={import.meta.env.BASE_URL+'svoyak/'+p.file+(retry?'?retry='+retry:'')} alt={p.alt} decoding="async" onLoad={e=>onLoaded(e.currentTarget.naturalWidth>0)} onError={()=>onLoaded(false)}/>{loaded!==true&&<p className="caption-loading" role="status">Загружаем реальный кадр…</p>}</>}
 <figcaption className="caption-photo-info">Подлинное фото · {p.date.slice(0,10)}<details><summary>Автор: {p.author} · {p.licenseName}</summary><p>{captionPhotoAttribution(p)} · {p.edit}</p><a href={p.source} target="_blank" rel="noopener noreferrer">Первоисточник</a> · <a href={p.license} target="_blank" rel="noopener noreferrer">Лицензия</a>{p.context&&<p>{p.context.note} <a href={p.context.reference} target="_blank" rel="noopener noreferrer">Контекст тренда</a></p>}</details></figcaption>
 </figure>;
}
