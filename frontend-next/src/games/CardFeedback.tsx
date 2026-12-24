import {useEffect,useState} from "react";
import type {TopicGame} from "./topics-v15/party-topic-engine";
import {readCardFeedback,removeCardFeedback,saveFeedbackChoice} from "./card-feedback-storage";
import {RATINGS,REPORTS,type FeedbackChoice} from "./card-feedback";
import "./card-feedback.css";
const LABEL:Record<FeedbackChoice,string>={laugh:"😂 Разъебало",great:"🔥 Отличный",boring:"😐 Скучно",repeat:"🔁 Уже было",offTopic:"🤨 Не тема",wrong:"❌ Неверно",outdated:"🕸 Устарело",audio:"🔇 Проблема со звуком",video:"🎬 Проблема с видео"};
export default function CardFeedback({game,cardId,mediaKind}:{game:TopicGame;cardId:string;mediaKind?:"audio"|"video"|"photo"}){
 const [state,setState]=useState(()=>readCardFeedback(game));useEffect(()=>setState(readCardFeedback(game)),[game,cardId]);
 const row=state[cardId],choices=REPORTS.filter(r=>r!=="audio"&&r!=="video"||r===mediaKind);
 const selected=(k:FeedbackChoice)=>row?.rating===k||row?.reports.includes(k as typeof REPORTS[number])||false;
 const choose=(k:FeedbackChoice)=>setState(saveFeedbackChoice(game,cardId,k));
 return <section className="cf" aria-label="Оценка карточки"><h3>Как карточка?</h3><div className="cf-grid">{RATINGS.map(k=><button type="button" key={k} aria-pressed={selected(k)} onClick={()=>choose(k)}>{LABEL[k]}</button>)}</div><details><summary>Сообщить о проблеме</summary><div className="cf-grid">{choices.map(k=><button type="button" key={k} aria-pressed={selected(k)} onClick={()=>choose(k)}>{LABEL[k]}</button>)}</div></details><div role="status" className="cf-note">{row?"Сохранено на этом устройстве.":"Необязательно, можно сразу играть дальше."}</div>{row&&<button type="button" className="cf-clear" onClick={()=>setState(removeCardFeedback(game,cardId))}>Сбросить оценку карточки</button>}</section>;
}
