# Secondary-topic editorial pass V29 (V26 assembled basis)

Reviewed all 210 heuristic observations (190 distinct card IDs) from previous tag audit. This is a manual cross-label review, not a keyword-only rewrite; the full decision list, including retained and deferred cases, is manual-disposition.json. 127 observations targeted: 123 text/payload repairs and 4 tag corrections. 47 retained as reasonable contextual matches despite absence of keywords. 36 left explicitly deferred because the secondary label is ambiguous or better handled in the next taxonomy pass, not because they were assumed correct. Heuristic list is not proof every unflagged card is high-quality.

120 exact stable ID modifications across 19 constructor mechanics (106 adult opt-in, 14 safe), including 9 additional edits to childhood/holiday humor and a story hook. 116 text/payload modifications and 4 metadata-only semantic retags. No altered age, consent, intensity, quality metric, or count. 3335 cards, 1676 adult. 6 dark-humor cards revised, 4 holiday-tagged cards, 6 childhood-tagged cards. Factual old 13 stock/constructor cross-overlaps preserved, 5164 normalized combined distinct keys. No new stock, quiz, media or online changes.

## Examples and category decisions
- **Adult chats**: «Две реальные комедии о неверности…» is not a chat prompt; left deferred rather than forcing a near-duplicate. Actual edits distinguish message medium, voice note, screenshot, dating-app click, and genuine awkward experience.
- **Adult jealousy**: a generic gift from former relationships lacks jealousy. «К какому человеку из жизни бывших ты ревновал так глупо, что теперь самому смешно?»
- **Adult exes**: merely having a bad date does not imply a former partner. «Два реальных момента, когда свидание с бывшими пошло наперекосяк, и один выдуманный.»
- **Wrong Answers**: intentionally obvious correct anchors remain, per inhibition rule. «Как называется текст, которым человек первым пытается познакомиться в чате?» → accepted «Подкат, первое сообщение». No school-style harder facts added.
- **Crocodile**: recognizable actions, max 3 words; «Подмигивание исподтишка» → «Пишет крашу ночью», «Комплимент шёпотом» → «Шлёт пошлый кружок».
- **Dark humor**: replace neutral retirement speeches for appliances with macabre fictional dilemmas, e.g. «Какой подарок призраку был бы самым бесполезным?», options: плед / будильник / абонемент в зал. Court: fictional ghost collecting an old debt, providing charge, defense and humor without graphic harm.
- **Nostalgia**: «Я никогда не давал школьной ручке собственное имя…» → «В детстве делал вид, что игрушка живая, и прятался от неё после страшного фильма.» Story: old game console save from childhood with today's date, unresolved hook.
- **Holiday**: concrete family tradition instead of forced object personification: «Какой подарок на Новый год в детстве ты хотел настолько сильно, что до сих пор помнишь упаковку?»
- **Actual tag corrections**:
  - b06-sp-017: intimacy-store advertising location was labeled adultChats; replace adultChats with bawdy, retain adult + dirtyHumor, no forced changes to coherent roles.
  - b11-id-033 romantic portrait photographer: replace adultChats with adultCrush, retain adultFlirt.
  - b10-wr-034 divorce on New Year: remove adultJealousy, keep adult, adultExes, newYear.
  - b09-al-034 divorce process: remove adultJealousy, keep adult and adultExes, same playable taboo payload.
- **Retained contextual matches** include a romantic confession read and ignored (chat implied), jealousy toward a pet or another person, return of shared possessions after separation, a fictional secret affair. The disposition explicitly separates these from dubious category cases.
- **Deferred** include film-actor prompts without concrete chat, redundant plot involving identical bouquets, identity roles too vague to reliably infer adultChats, and near-synonym pairs. Their row IDs are in the disposition for next independent review. Avoid tagging as adultChat merely to pad category.

Competitor-informed: same prior V26 study (TOZ, Heads Up, 5 Second Rule, Taboo, Jackbox, Two Truths and a Lie, etc.) as cited in comparative report. Real-life disclosure beats copywriting assignments, visual action rather than abstract scene, five-second accessible classes, distinguishable undercover pairs, no answer leaked in media. This iteration does not claim new live trend verification or proprietary questions/actual protected media. 

## Validation
Exact before/after source, reasons, tags in constructor-overlay.json; lazy module data and integration patch separate. Strict standalone TypeScript pass. Actual isolated assembled lazy-selector tests 2/2: every 120 changed ID comes from current actual selector, each after field matches, old metadata preserved except four intended tags, each selected secondary tag returns card, removed tag excludes it, adult cards never eligible in safe context, payloads and exact normalized overlaps. Integrated historical regression subset 33/33 passed. No production/browser/physical device run in this pass.
