import {useEffect,useRef,useState} from 'react';
import {MultimediaClueV16} from './MultimediaClueV16';
import {prepareCompanyMedia,type SessionAttachment} from './company-svoyak-media';
import type {PublicMedia} from './multimedia-v16-model';
export default function CompanyQuestionMedia({attachment,authorized,onReady,onSkip}:{attachment:SessionAttachment|undefined;authorized:boolean;onReady:(ready:boolean)=>void;onSkip:()=>void}){
 const [media,setMedia]=useState<PublicMedia|null>(null),[error,setError]=useState(''),[attempt,setAttempt]=useState(0);
 const ready=useRef(onReady);ready.current=onReady;
 useEffect(()=>{
  let disposed=false,dispose:(()=>void)|undefined;setMedia(null);setError('');ready.current(false);
  if(!attachment||!authorized){setError('Файл не прикреплён. Пропустите вопрос без штрафа.');return;}
  void prepareCompanyMedia(attachment,authorized).then(result=>{if(disposed){result.dispose();return;}dispose=result.dispose;setMedia(result.media);}).catch(e=>{if(!disposed)setError(e instanceof Error?e.message:'Фрагмент не открывается.');});
  return()=>{disposed=true;dispose?.();};
 },[attachment,authorized,attempt]);
 if(error)return <div role="alert" className="mm16-error"><strong>Фрагмент недоступен</strong><p>{error}</p>{attachment&&authorized&&<button type="button" className="cp-secondary" onClick={()=>setAttempt(a=>a+1)}>Повторить подготовку</button>}<button type="button" className="cp-secondary" onClick={onSkip}>Пропустить без штрафа</button></div>;
 if(!media)return <p role="status">Готовим локальный фрагмент…</p>;
 return <MultimediaClueV16 media={media} onAnswerReady={onReady} onSkip={onSkip} allowSkip={false}/>;
}
