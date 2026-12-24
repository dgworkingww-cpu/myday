import json,re,hashlib,collections
from pathlib import Path
src=json.load(open('meme-registry-ru-2026.json')); by={r['id'].removeprefix('ru-meme-'):r for r in src['items']}
def norm(s):return re.sub(r'[^а-яa-z0-9]+','',s.casefold().replace('ё','е'))
cards=[]
for l in Path('bank-choices.tsv').read_text().splitlines():
 id,tier,theme,answer,*wrong=l.split('|')
 r=by[id];assert r['question'] and r['recencyBucket']!='candidate'
 answers=r['question']['acceptedAnswers']+[answer]
 assert len({norm(x) for x in [answer,*wrong]})==4,id
 assert not set(map(norm,wrong)) & set(map(norm,answers)),id
 # rotate position deterministically so answer is not always first
 options=[answer,*wrong];off=int(hashlib.sha256(id.encode()).hexdigest()[:4],16)%4;options=options[off:]+options[:off]
 card={'id':r['id'],'theme':theme,'tier':int(tier),'recency':r['recencyBucket'],'popularityWindow':r['popularityWindow'],'reviewedAt':r['verifiedAsOf'],'acceptedAnswers':list(dict.fromkeys(answers)),'source':src['sources'][r['sourceRefs'][0]]['url'],'sources':[src['sources'][k]['url'] for k in r['sourceRefs']],'question':r['question']['prompt'],'choices':options,'correct':options.index(answer),'explanation':answer+'. '+r['context'],'mediaStatus':'text-only; exact meme media not cleared'}
 cards.append(card)
assert len(cards)==len({r['id'] for r in cards})==98
assert len({norm(r['question']) for r in cards})==98
eligible=collections.defaultdict(list)
for c in cards:eligible[c['theme']].append(c)
for name,rows in eligible.items():
 if {x['tier'] for x in rows}=={1,2,3,4,5}:assert len({x['recency'] for x in rows})==1,(name,'mixed recency')
header='''// Generated from hand-reviewed registry and hand-authored distractors.
// Standalone staging bank: no active catalog import, no original meme media.
// Structurally compatible with engine Question. Source + recency remain in side metadata.
export type MemeRecency = "fresh14"|"recent30"|"quarter26"|"year26"|"year25"|"legend";
export interface MemeQuestion { id:string; theme:string; tier:number; recency:MemeRecency; popularityWindow:string; reviewedAt:string; acceptedAnswers:string[]; source:string; sources:string[]; question:string; choices:string[]; correct:number; explanation:string; mediaStatus:string }
export const memeRegistryQuestions:readonly MemeQuestion[] = '''
ts=header+json.dumps(cards,ensure_ascii=False,indent=2)+';\n'
ts+='''
export const memeBoardThemes:Record<string,{tier:number;q:{prompt:string;choices:string[];correct:number;explanation:string;reference:string;aliases:string[]}}[]>={};
export const memeThemeContext:Record<string,"memes">={};
export const memeThemeRecency:Record<string,MemeRecency>={};
for(const name of new Set(memeRegistryQuestions.map(c=>c.theme))){
 const rows=memeRegistryQuestions.filter(c=>c.theme===name);
 // No board theme if fewer than five difficulty tiers, even if the name sounds appealing.
 if(new Set(rows.map(c=>c.tier)).size!==5||new Set(rows.map(c=>c.recency)).size!==1)continue;
 memeBoardThemes[name]=rows.map(c=>({tier:c.tier,q:{prompt:c.question,choices:[...c.choices],correct:c.correct,explanation:c.explanation,reference:c.source,aliases:[...c.acceptedAnswers]}}));
 memeThemeContext[name]="memes";memeThemeRecency[name]=rows[0].recency;
}
export const memeCurrentBoardThemes=Object.fromEntries(Object.entries(memeBoardThemes).filter(([name])=>memeThemeRecency[name]!=="year25"&&memeThemeRecency[name]!=="legend"));
export const memeArchiveBoardThemes=Object.fromEntries(Object.entries(memeBoardThemes).filter(([name])=>memeThemeRecency[name]==="year25"||memeThemeRecency[name]==="legend"));
export const memeMetaByPrompt=Object.fromEntries(memeRegistryQuestions.map(c=>[c.question,{id:c.id,source:c.source,recency:c.recency,reviewedAt:c.reviewedAt,acceptedAnswers:[...c.acceptedAnswers]}]));
export const recencyWeights={fresh14:40,recent30:35,quarter26:15,year26:10} as const;
type WeightedBucket=keyof typeof recencyWeights;
export function strictMemeQuota(count:number,history:readonly string[]=[]){
 if(!Number.isInteger(count)||count<1)throw new RangeError("count must be a positive integer");
 const keys=Object.keys(recencyWeights) as WeightedBucket[];
 const quotas=Object.fromEntries(keys.map(k=>[k,Math.floor(count*recencyWeights[k]/100)])) as Record<WeightedBucket,number>;
 const sorted=[...keys].sort((a,b)=>(count*recencyWeights[b]%100)-(count*recencyWeights[a]%100));
 let left=count-Object.values(quotas).reduce((a,b)=>a+b,0);for(const k of sorted){if(left--<=0)break;quotas[k]++}
 const seen=new Set(history);
 const pools=Object.fromEntries(keys.map(k=>[k,memeRegistryQuestions.filter(c=>c.recency===k&&!seen.has(c.id))])) as Record<WeightedBucket,MemeQuestion[]>;
 const missing=Object.fromEntries(keys.map(k=>[k,Math.max(0,quotas[k]-pools[k].length)])) as Record<WeightedBucket,number>;
 const available=Object.fromEntries(keys.map(k=>[k,pools[k].length])) as Record<WeightedBucket,number>;
 const ok=Object.values(missing).every(n=>n===0);
 return {ok,quotas,available,missing,cards:ok?keys.flatMap(k=>pools[k].slice(0,quotas[k])):[]};
}
// Explicit archive/recency override is separate from strict quota; no replacement from other buckets.
export function memeQuestionsIn(bucket:MemeRecency,history:readonly string[]=[]){const seen=new Set(history);return memeRegistryQuestions.filter(q=>q.recency===bucket&&!seen.has(q.id));}
'''
Path('meme-registry-bank.ts').write_text(ts)
print('cards',len(cards),'complete themes',[(k,len(v)) for k,v in eligible.items() if {x['tier'] for x in v}=={1,2,3,4,5}])
