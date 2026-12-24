# V28: deep constructor review (V25 basis)
No extra cards, unchanged stable IDs, age, intensity, topics and unrelated payloads. 150 explicit substitutions across all 19 non-caption mechanics (81 existing opt-in adults); no ordinary deck, quiz, media or online changes. 3335 constructor records total, including the 133 stale caption text records that are still present in constructor data but independent visual-caption UI is not edited here. 1676 adult cards, 57 topic labels. Do not equate exact card count with distinct player experiences.

## Actual changes
Truth 14; Dare 13; Flag 13; Five 13; Charades 12; Who 11; Never 10; Ranking 8; Phone 7; Lie 6; Sync 6; Wrong 6; Court 6; Story 6; Alias 5; Imposter 5; Auction 4; Identity 3; Spy 2. Exact before/after fields and editorial reasons in constructor-overlay.json; unmodified tags and adult metadata documented there. Uses earlier competitor evidence (V26 comparative review): real experience instead of copywriting assignments, familiar mime actions, three concrete answers in five seconds, honest pair distinction, player-generated punchline, explicit two truths plus one false claim. No copied cards or protected music.

|Mechanic|Before|After|
|---|---|---|
|Truth / dark humour|Какая твоя вещь заслуживает торжественного некролога за отданные годы жизни?|Какой совершенно идиотский поступок ты бы запретил упоминать на собственных похоронах?|
|Truth / dirty humour|Как звали бы героя любовного романа, который забыл снять бахилы и теперь пытается быть сексуальным?|Какая твоя попытка выглядеть сексуально закончилась настолько всрато, что теперь это любимая история?|
|Dare / dark humour|Прочти эпитафию раздавленной упаковке чипсов.|Разыграй призрака, которого выгнали из квартиры за неоплаченную коммуналку.|
|Five / dark humour|Назови три надписи для памятника сломанному будильнику.|Три фразы, которые нельзя говорить у гроба.|
|Who / adult|Кто согласится продать соседям свой ночной конфуз как экскурсию по квартире?|Кто после ночной встречи уйдёт с таким пафосом, что только в лифте заметит чужие трусы?|
|Wrong / holiday+adult|Что официально оформляют супруги, когда прекращают брак?|Что официально оформили супруги под Новый год, если расторгли брак? Ответ: Развод.|
|Flag / holiday|Разрешает каждому гостю отказаться от конкурсов без объяснений.|На новогодней вечеринке разрешает гостям пропускать конкурсы без объяснений.|
|Lie / adult exes|Три вымышленных предмета, которые я мог забыть после ночной тусовки, с одной правдоподобной отмазкой.|Два предмета, которые реально забыл у бывших после ночёвки, и один выдуманный.|
|Phone / dark humour|Сломанный будильник открывает фонд помощи жертвам утреннего понедельника.|Скелет на остановке смотрит на часы и табличку «5 минут».|
|Alias / adult|Гипюровые чулки|Кружевное бельё; табу: трусы, лифчик, узор|
|Spy / dark humour|Музей сломанной бытовой техники|Похоронное бюро для роботов; шесть distinct roles|

## Category review
All 3335 metadata rows scanned (57 labels, full per-tag inventory). 0 explicit adult flag/tag mismatches. Heuristic semantic triage, not a proof of relevance: all 178 newYear-tagged rows now match a seasonal-context keyword in prompt/payload (before 11 lacked one, all 11 repaired in this pass). Some may still be generic festive references; manual review remains needed. Dark humor had 76 entries, many repetitive object obituary jokes; 32 revisions among this tag replace several template families. Existing tags were intentionally preserved, not reclassified or broadened. 
The lexical tag-audit.json flags 210 potential weak secondary-tag correspondences: adultChats 113, adultCheating 37, adultJealousy 34, adultExes 20, darkHumor 6 (actual counts in JSON). Numerous flags are false positives from inflections or implicit relationship context. Examples for further editorial review:
- b15-tr-032, adultJealousy: «Какой подарок из прошлых отношений хотелось выбросить, но он оказался слишком полезным?» does not clearly involve jealousy.
- b04-da-029, adultChats: «Преврати сухое „добрый вечер“ в нелепый подкат, меняя лишь интонацию.» verbal performance unclear chat context.
- b16-sp-011 darkHumor: «Музей провальных изобретений» not inherently dark; changing venue requires roles review.
- b16-co-011 darkHumor: night lamp accused of disrupting plan to sleep; weak dark association.

- Legacy caption 133 entries are not proof of multimedia quality. They remain outside this pass.
No player testing or evidence that all 3335 cards are funny; do not claim it. No fake 2026 trend claims or external assets.

## Validation
Exact V25 base snapshot reviewed; no new normalized cross-stock/constructor or global prompt identity collisions, actual 13 historically allowed overlaps preserved. 1842 ordinary distinct +3335 constructor −13 =5164; no count change. Tests import lazy actual selector through isolated integration and verify 150 exact replacements, age, metadata, short Charades, correct Alias/Spy/Sync/Imposter/Wrong payload, Never grammar, Five prompt form, eligibility and old cross-overlap set. Final focused 2/2 pass. Strict standalone TypeScript pass and earlier integrated regression subset 31/31 pass before 1 final targeted swap (which reran focused tests). Full suite and real browser/Telegram tests remain to integration owner. 
