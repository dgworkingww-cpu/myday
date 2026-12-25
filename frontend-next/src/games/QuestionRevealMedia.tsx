import {useRef} from 'react';
import {safeRevealMedia} from '../../../supabase/functions/myday-svoyak/reveal-media.ts';
import {ClueMedia} from './ClueMedia';
/** Only mounted by a judged/result screen; never preloads the resolution. */
export default function QuestionRevealMedia({source,onPlay,credit,sourceUrl,license}:{source:unknown;onPlay?:()=>void;credit?:string;sourceUrl?:string;license?:string}){
 const mediaRef=useRef<HTMLMediaElement|null>(null);const media=safeRevealMedia(source);
 if(!media)return null;
 return <section className="sv-question-reveal-media" aria-label="Развязка вопроса" data-testid="question-reveal-media"><ClueMedia source={media} mediaRef={mediaRef} onPlay={onPlay??(()=>{})} reveal credit={credit} sourceUrl={sourceUrl} license={license}/></section>;
}
