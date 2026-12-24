import {readFileSync} from "node:fs";
import {newGame,eventAt} from '../src/games/svoyak.ts';
import {localDeck} from '../src/games/local-youth.ts';
import {choices25} from '../src/games/local-editorial-25.ts';
import {pilotMedia,PHOTO_MODES} from '../src/games/multimedia-v16-model.ts';
const duration=new Map(JSON.parse(readFileSync(new URL('../../docs/tusnya-v16-media-manifest.json',import.meta.url),'utf8')).records.map(x=>[x.file,x.duration??0]));
const themes=['Природа сломала физику','Странности без нейросети','Настоящие видео','Кто издал этот звук?'];
const picks=[...themes,...choices25('party').filter(x=>!themes.includes(x)).slice(0,2)];
let fixture;for(let seed=1;seed<200&&!fixture;seed++){const game=newGame('solo',['Тест'],true,seed,60,'party-inline-v13','party',picks);const cells=localDeck(game).groups.flatMap((c,j)=>c.clues.map((q,i)=>({cell:j*5+i,media:pilotMedia(q),choice:q.choices[q.answer],special:eventAt(j*5+i,game.seed)}))).filter(q=>q.media&&!q.special);const photos=PHOTO_MODES.map(m=>cells.find(c=>c.media.kind==='image'&&c.media.photoMode===m));const other=['audio','video'].map(m=>cells.filter(c=>c.media.kind===m).sort((a,b)=>(duration.get(b.media.file)??0)-(duration.get(a.media.file)??0))[0]);const used=[...photos,...other].map(c=>c?.cell);const skip=cells.find(c=>!used.includes(c.cell));if([...photos,...other,skip].every(Boolean))fixture={game,photos,other,skip};}if(!fixture)throw Error('Missing fixture');console.log(JSON.stringify(fixture));
