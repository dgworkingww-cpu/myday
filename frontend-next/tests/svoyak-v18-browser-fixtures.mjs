import {newGame,eventAt} from '../src/games/svoyak.ts';
import {localDeck} from '../src/games/local-youth.ts';
import {fusionRebus27} from '../../supabase/functions/myday-svoyak/bank/fusion-rebus-27.ts';
import {media28Batch3} from '../../supabase/functions/myday-svoyak/bank/media-28-batch3.ts';
import {media29Batch4} from '../../supabase/functions/myday-svoyak/bank/media-29-batch4.ts';
const picks=[...Object.keys(fusionRebus27),'Узнай звук города','Гифка ломает мозг','Кино за 10 секунд: снято вживую'];
// All selected themes are new except one established video category; select only V18 fresh batch assets for tests.
picks[4]='Шеф, ты уверен?';
let fixture;for(let seed=1;seed<100&&!fixture;seed++){
 const game=newGame('solo',['Тест'],true,seed,60,'party-inline-v15','party',picks);
 const cells=localDeck(game).groups.flatMap((c,j)=>c.clues.map((q,i)=>({name:c.title,cell:j*5+i,file:q.photo??q.media?.file,kind:q.photo?'image':q.media?.kind,answer:q.answer,choice:q.choices[q.answer],special:eventAt(j*5+i,game.seed),rebus:Object.hasOwn(fusionRebus27,c.title)})));
 const chosen={rebus:cells.find(x=>x.rebus&&!x.special),photo:cells.find(x=>x.kind==='image'&&!x.rebus&&!x.special),audio:cells.find(x=>x.kind==='audio'&&!x.special),video:cells.find(x=>x.kind==='video'&&!x.special)};
 if(Object.values(chosen).every(Boolean))fixture={game,chosen};
}
if(!fixture)throw Error('Missing fixture');console.log(JSON.stringify(fixture));
