import csv,json,hashlib
from pathlib import Path
src=Path(__file__).parent
rows=[]
for r in csv.DictReader(open(src/'cards.tsv'),delimiter='|'):
    answer=r['answer']
    ident='ru-meme-'+r['id']
    choices=[answer]+[r[f'wrong{i}'] for i in range(1,4)]
    shift=int(hashlib.md5(ident.encode()).hexdigest(),16)%4
    choices=choices[shift:]+choices[:shift]
    rows.append(dict(id=ident,theme=r['theme'],tier=int(r['tier']),recency=r['recency'],popularityWindow=r['window'],reviewedAt='2026-12-24',acceptedAnswers=list(dict.fromkeys([answer]+r['aliases'].split(';') if r['aliases'] else [answer])),source=r['source'],sources=[r['source']]+([r['extra']] if r['extra'] else []),question=r['question'],choices=choices,correct=choices.index(answer),explanation=r['explanation'],mediaStatus='text-only; exact meme media not cleared'))
(src/'meme-registry-extension02.json').write_text(json.dumps({'asOf':'2026-12-24','cards':rows},ensure_ascii=False,indent=2)+'\n')
prefix="""// Independent editorial extension; not imported into a live catalog.
// Source and recency refer to documented wave, not article publication date.
import type {MemeQuestion} from './meme-registry-bank.ts';
export const memeExtension02Questions: readonly MemeQuestion[] = """
suffix=""";
export const memeExtension02Themes = Object.fromEntries([...new Set(memeExtension02Questions.map(c=>c.theme))].flatMap(theme=>{
 const cards=memeExtension02Questions.filter(c=>c.theme===theme);
 if(new Set(cards.map(c=>c.tier)).size!==5||new Set(cards.map(c=>c.recency)).size!==1)return [];
 return [[theme,cards.map(c=>({tier:c.tier,q:{prompt:c.question,choices:c.choices,correct:c.correct,explanation:c.explanation,reference:c.source,aliases:c.acceptedAnswers}}))]];
}));
export const memeExtension02Context = Object.fromEntries(Object.keys(memeExtension02Themes).map(t=>[t,'memes' as const]));
export const memeExtension02Recency = Object.fromEntries(Object.keys(memeExtension02Themes).map(t=>[t,memeExtension02Questions.find(c=>c.theme===t)!.recency]));
"""
(src/'meme-registry-extension02.ts').write_text(prefix+json.dumps(rows,ensure_ascii=False,indent=2)+suffix)
print(len(rows))
