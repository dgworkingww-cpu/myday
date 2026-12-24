from pathlib import Path
import json,re,collections,unicodedata
src={
'MLG':('Медиалогия, рейтинг русскоязычных сообщений (1 янв–12 дек 2026)','https://www.mlg.ru/ratings/research/15270/','annual-social-monitoring'),
'BA1':('Brand Analytics Q1, 1 янв–31 мар 2026','https://brandanalytics.ru/blog/15-top-of-memes-russian-2026','quarter-social-monitoring'),
'BA2':('Brand Analytics Q2, 1 апр–30 июн 2026','https://brandanalytics.ru/blog/memy-i-trendy-runeta-2-kvartal-2026','quarter-social-monitoring'),
'BA3':('Brand Analytics Q3, 1 июл–30 сен 2026','https://brandanalytics.ru/blog/top-memes-q3-2026','quarter-social-monitoring'),
'TJ':('Т—Ж, обзор мемов 2026, редакция по месяцам','https://t-j.ru/best-memes-2026/','editorial-chronology'),
'METRO':('Metro, обзор октября и ноября 2026','https://www.metronews.ru/lifestyle/reviews/ot-bluti-fruti-do-kapisko-glavnye-memy-tiktok-oseni-2026-goda-2193691/','editorial-chronology'),
'RIAMO':('РИАМО, обзор 2026','https://riamo.ru/articles/istorii/fa-vatafa-panch-i-mognu-glavnye-memy-2026-goda-kotorye-zapolonili-lentu/','editorial-chronology'),
'RBC':('РБК, темы соцмедиа 1 янв–1 дек 2026','https://www.rbc.ru/society/14/12/2026/6b200ee46e3d5be97506b035','annual-social-monitoring'),
'TJREG':('Likeable, обзор 14 декабря 2026','https://likeable.ru/news/siks-seven-vozglavil-top-memov-2026-2026-12-14','secondary-editorial'),
'ECO':('Т—Ж, экономические итоги 2026','https://t-j.ru/economic-memes-2026/','secondary-editorial'),
'MEMNOV':('Мемепедия, ноябрь 2026, опубликовано 30 ноября','https://memepedia.world/glavnye-memy-noyabrya-2026/','editorial-chronology'),
'VV':('ЩИ ВкусВилл, итоги 2026','https://vkusvill.ru/media/journal/moti-chizkeyk-babuin-i-kola-chem-zapomnilsya-internet-v-2026-godu-chast-2.html','secondary-editorial'),
'THIRD':('Т—Ж, теория третьего варианта, середина декабря 2026 в русскоязычном сегменте','https://t-j.ru/pord-verpno-meme/','editorial-chronology'),
'DUROV':('Мемепедия, выступление 2 декабря и пост автора 3 декабря 2026','https://memepedia.world/durov-v-majke-prezentoval-novostnuyu-lentu-i-vse-zabyli-o-novostyax/','editorial-with-primary-post'),
'GAZYAVA':('Мемепедия, опубликовано 19 декабря, обновлено 23 декабря 2026, волна с конца ноября','https://memepedia.world/gazyava/','editorial-chronology'),
'DUMBFRUIT':('Мемепедия, исходный пост 6 декабря, статья 8 декабря 2026','https://memepedia.world/tupaya-frukta/','editorial-with-primary-post'),
'TREND':('Мемепедия, редакционная страница «Сегодня в тренде», проверена 24 декабря 2026','https://memepedia.world/trending/','site-specific-trend-list'),
'PORDMAIL':('Hi-Tech Mail, обзор мема 22 декабря 2026','https://hi-tech.mail.ru/articles/164056-pord-mem/','editorial-chronology'),
'AIHERE':('AIHere, коммерческий блог, сезонный формат, декабрь 2026','https://aihere.ru/blog/trendy/trend-proshchay-2026-privet-2027/','commercial-lead-only'),
'BA25':('Brand Analytics, 1 янв–30 ноя 2025','https://brandanalytics.ru/blog/brand-analytics-memes-2025-popular','annual-social-monitoring'),
'MLG25':('Медиалогия, мемы 2025','https://www.mlg.ru/blog/viral_smm/medialogiya-nazvala-samye-populyarnye-memy-2025-goda/','annual-social-monitoring'),
'VED25':('Ведомости, мемы 2025','https://ved.vedomosti.ru/longreads/single/69539699a1530f7d78d34af2','editorial-chronology'),
'VZHUH':('Мемепедия, история Вжуха','https://memepedia.world/vjuh/','editorial-chronology'),
'FIASKO':('Мемепедия, история фиаско','https://memepedia.world/eto-fiasko-bratan/','editorial-chronology'),
'NATASHA':('Мемепедия, история Наташи','https://memepedia.world/natash-my-tam-vsyo-uronili/','editorial-chronology'),
'ZHDUN':('Мемепедия, история Ждуна','https://memepedia.world/zhdun/','editorial-chronology'),
'DOG2018':('Мемепедия, собачьи мемы 2018','https://memepedia.world/sobachij-god-glavnye-memy-s-simvolom-2018/','editorial-chronology')
}
mlg_rank=dict(zip(['six-seven','cheremsha','burmalda','backrooms','kotost','mozno','kanye-concert','ganvest','return2016','hermesovka','kolbasenko','koch','bees','dog-tiger','toxis','ohayo','shuesh','haaland','musya','plaksik'],[2100000,1100000,1000000,642800,642000,518300,303100,296900,266800,266700,264800,224300,189300,135200,126900,122900,113200,102800,99600,97100]))
# Hermesovka MLG's annual count tracks broad Sinyak family rather than this exact subformat.
alternates={
'toxis':('https://commons.wikimedia.org/wiki/File:Toxis_(2026-06-16)_(cropped).jpg','CC BY 4.0','Forbes','Портрет из другого видео, а не оригинальный мем/аудио; кадр кадрирован/увеличен.'),
'haaland':('https://commons.wikimedia.org/wiki/File:Erling_Haaland_2023.jpg','CC BY-SA 4.0','Jacek Stanislawek','Фото футболиста в матче 2023, не мемный кадр; учитывать права личности.'),
'zayka':('https://commons.wikimedia.org/wiki/File:Elijah_Wood_(47955397556).jpg','CC BY-SA 2.0','Gage Skidmore','Фото 2019, не исходный портрет мема.'),
'kojima':('https://commons.wikimedia.org/wiki/File:Hideo_Kojima_2025_SXSW.jpg','CC BY-SA 4.0','AirEdits','Фото 2025, не мемеозная задумчивая фотография.')
}
def norm(s):return re.sub(r'[^а-яa-z0-9]+','',unicodedata.normalize('NFKC',s).casefold().replace('ё','е'))
rows=[]
# Explicit review flags: user can play clean text where suitable; names/wordplay not equivalent to popularity rank.
for line in Path('registry.tsv').read_text().splitlines():
 id,title,origin,pop,bucket,refs,ctx,q,ans=line.split('|')
 refkeys=refs.split(',')
 assert all(x in src for x in refkeys)
 kind='candidate' if bucket=='candidate' else 'verified-editorial' if all('monitoring' not in src[x][2] for x in refkeys) else 'verified-ranking'
 question=None if q=='—' else {'prompt':q,'acceptedAnswers':list(dict.fromkeys(ans.split(';'))),'match':'exact-normalized','format':'text','review':'human-editor-pass-required' if bucket=='candidate' else 'draft-fact-checked'}
 if id in ['six-seven','toxis','ganvest','mognu','hoa','everest','sedaya','bees','fake-bento','gazyava','homer-barts','chip45','systems','genius','diamonds33','capisco','rumple','beaver','ufc-wave']: media_reason='Точный исходный звук/ролик не имеет проверенной открытой лицензии; не встраивать, не скачивать.'
 else: media_reason='Открытая лицензия точного исходного изображения/видео не установлена. Не встраивать автоматически.'
 media={'status':'unknown-not-cleared','url':None,'license':None,'reason':media_reason,'safeAlternative':'original-art-inspired-by-general-idea, clearly labeled; or text-only'}
 if id in alternates:
  u,lic,a,n=alternates[id];media['contextPortrait']={'url':u,'license':lic,'credit':a,'note':n,'status':'license-page-verified-not-original-meme','downloaded':False}
 counts=None if id not in mlg_rank else {'approximateMentions':mlg_rank[id],'source':'MLG','window':'2026-01-01/2026-12-12','scope':'all monitored Russian-language social media, not TikTok-only','caveat':'широкая семья Синяка, не отдельная карточка' if id=='hermesovka' else 'число сообщений, не просмотры/уникальные люди'}
 rows.append({'id':'ru-meme-'+id,'title':title,'origin':origin,'popularityWindow':pop,'recencyBucket':bucket,'verifiedAsOf':'2026-12-24','evidenceLevel':kind,'sourceRefs':refkeys,'context':ctx,'question':question,'media':media,'ranking':counts,'currentEditorialSignal':({'source':'TREND','asOf':'2026-12-24','scope':'Мемепедия: редакционный список; не более широкие данные TikTok'} if id in ['dumb-fruit','baboon','kojima','add-something','snowmei','dog-tiger','mognu'] else None)})
# title, questions, IDs distinct. Explicit family aliases grouped not inflated.
for key in ['id','title']: assert len({norm(r[key]) for r in rows})==len(rows),key
qs=[norm(r['question']['prompt']) for r in rows if r['question']]
assert len(qs)==len(set(qs))
for r in rows:
 if r['question']:
  assert len(r['question']['prompt'])<=160 and all(a.strip() for a in r['question']['acceptedAnswers'])
  # Normalize duplicate alternate spellings to single semantic value at runtime.
  r['question']['acceptedAnswers']=list({norm(a):a for a in reversed(r['question']['acceptedAnswers'])}.values())[::-1]
sourcebook={k:{'label':v[0],'url':v[1],'kind':v[2]} for k,v in src.items()}
buckets=collections.Counter(r['recencyBucket'] for r in rows)
data={'asOf':'2026-12-24','language':'ru','sources':sourcebook,'recencyRules':{'fresh14':{'window':'2026-12-10..2026-12-24','weight':40},'recent30':{'window':'2026-11-24..2026-12-09','weight':35},'quarter26':{'window':'2026-09-24..2026-11-23','weight':15},'year26':{'window':'2026-01-01..2026-09-23 or only annual-wide evidence','weight':10},'year25':{'weight':0},'legend':{'weight':0},'candidate':{'weight':0},'strict':'Conservative: date of source publication is not meme popularity date. Uncertain month crossing cutoff falls into older bucket. A year-wide ranking never promotes to fresh. Do not silently fill the quota; report shortage and ask to broaden. No duplicates by meme-family ID.'},'counts':dict(buckets),'items':rows}
Path('meme-registry-ru-2026.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
md=['# Реестр мемов Рунета — 24 декабря 2026','',f'Всего {len(rows)} отдельных семейств; подтверждённые в 2026: {sum(buckets[x] for x in ["fresh14","recent30","quarter26","year26"])}. Исторический блок: {buckets["year25"]} за 2025 и {buckets["legend"]} легендарных. Дополнительно {buckets["candidate"]} кандидат без независимого подтверждения массовости.','', 'Проверено текстовое описание и окно популярности, а не воспроизведены видео/музыка. Не измеряем свежие TikTok просмотры; годовой рейтинг относится к совокупности русскоязычных платформ. Публикация статьи в декабре не делает старый мем свежим. Семь семейств дополнительно присутствуют в сегодняшнем списке одного сайта Мемепедия: это отдельное поле currentEditorialSignal, не основание автоматически повышать бакет популярности. Приоритеты: 40% последние 14 дней, 35% предыдущие 16 дней (15–30), 15% 31–90, 10% старше 90 дней в 2026. Сезонная/крайне узкая кандидатура исключена до перепроверки. 2025 и легенды только по явной теме. Источник с широким интервалом означает консервативный старший бакет. Если квота невозможна, показываем нехватку и предлагаем явно расширить период, без ложного переименования.','', 'Точные исходные мем-медиа не очищены ни по одной карточке: никакого скачивания защищённого аудио/видео. 4 открыто лицензированных портрета — возможные контекстные изображения, НЕ исходные кадры. Перед встраиванием соблюсти атрибуцию, ссылку на лицензию, отметку изменений и ограничения прав личности; другим карточкам оригинальное искусство (не выдавать за исходник) или текст.','', '## Срез','']
md+=['| Бакет | Число |','|---|---:|']+[f'| {k} | {v} |' for k,v in sorted(buckets.items())]
md+=['','## Ссылки и методика','']+[f'- **{k}** [{v[0]}]({v[1]}) — {v[2]}' for k,v in src.items()]
md+=['','## Карточки','', '| Мем | Появление / всплеск | Бакет | Контекст | Вопрос | Ответы | Источники |','|---|---|---|---|---|---|---|']
for r in rows:
 q=r['question'];md.append('| '+ ' | '.join([r['title'],r['origin']+' / '+r['popularityWindow'],r['recencyBucket'],r['context'],q['prompt'] if q else 'Отложить: нужен честный вопрос',', '.join(q['acceptedAnswers']) if q else '—',', '.join(r['sourceRefs'])])+' |')
md+=['','## Альтернативные открытые изображения (не исходные мемы)','']+[f'- {r["title"]}: [{r["media"]["contextPortrait"]["credit"]}]({r["media"]["contextPortrait"]["url"]}) — {r["media"]["contextPortrait"]["license"]}; {r["media"]["contextPortrait"]["note"]}' for r in rows if 'contextPortrait' in r['media']]
md+=['','## Проверки', '', 'ID, заголовки и вопросы уникальны после русской нормализации. Синонимы и варианты написания объединяются без дублирования карточки. Триан/порд/сикнорп — одно семейство; «собачка» с эвфемизмами — одна запись; пиковая волна Холанда и ранние эдиты — одна запись. Два неудачных вопроса (Коч, числовой шифр) оставлены без playable-вопроса. Все вопросы — редакторские кандидаты для игры: не импортировать автоматически до дополнительного игрового теста и проверки уместности.']
Path('meme-registry-ru-2026.md').write_text('\n'.join(md)+'\n')
print(len(rows),buckets,'questions',len(qs))
