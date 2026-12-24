# V27: second comparative playability pass (V24 base)

No live release, no new cards. Exact ordinary selector values revised in 19 mechanisms (Truth/Dare is one visible game represented by two decks). Visual Caption and Свояк quiz intentionally untouched because separate agents own their next revisions. No edits to V24 checkout. Existing V26 comparative evidence in /workspace/shared/tusnya-v26-competitor-editorial/COMPARATIVE-REVIEW.md; this pass builds on that documented research rather than inventing additional competitor feedback.

**115 substitutions**: Charades 22; Five seconds 15; Alias 14; Wrong answer 13; Two truths / Lie 10; Truth 4; Phone 4; Dare, Who, Never, Flag, Imposter, Auction, Court, Ranking, Story 3 each; Sync, Identity, Spy 2 each. Moods: 49 holiday, 24 party, 18 meme/internet, 12 smart, 12 explicit opt-in spicy. All ordinary deck sizes unchanged.

## Editorial criteria and changes
Use the V26 weighted rubric, but apply it per mechanic. No fake precision numerical scores: playable, short, naturally phrased, one clear action or concept, strict mood, genuine possibility for player-generated punchline. For Wrong Answer, intentionally obvious correct answers are critical to the inhibition mechanic; difficult questions would defeat it. For Five Seconds, the correct design is an accessible class with several obvious valid answers and an amusing constraint. For Charades, players should not have to explain lengthy scenes: actions and concrete expressions preferred. For Alias, exactly three genuinely useful taboo cues, avoiding obscure jargon. For Lie, clear two truths plus one false claim where formerly only one anecdote or ambiguous list was supplied.

|Mechanic / mood|Before|After|Reason|
|---|---|---|---|
|Five / holiday|Три мема 2026 года|Три подарка, которые Дед Мороз забрал бы обратно.|Explicit seasonal prompt, open answers|
|Five / party|Три профессии, которым мешает внезапная икота|Три фразы, за которые тебя выгонят из караоке.|Answerable in 5s, no double inference|
|Charades / party|Ночной поиск тапка|Наступить на лего|Immediate physical action and reaction|
|Charades / memes|Зевающий кот|Удивлённый Пикачу|Established meme expression, not claim of 2026 recency|
|Charades / spicy|Закрытый туалет|Застегнуть лифчик|Adult-themed voluntary mime, no physical contact required|
|Alias / party|Тейблтент|Пункт выдачи (посылка, заказ, забрать)|Accessible vocabulary, taboo clues matter|
|Alias / holiday|Бэкрумс|Новогодняя открытка|Actual holiday category|
|Wrong / holiday|Какое число в меме идёт сразу после шести?|Что обычно ставят на макушку ёлки?|Seasonal reflex question with clear correct answer|
|Lie / party|Необычный предмет, который я притащил домой совершенно бесплатно.|Два странных предмета, которые тебе подарили, и один выдуманный.|Clear three-statement structure|
|Lie / spicy|Три причины, почему я однажды прятался в туалете на тусовке.|Два случая, когда после близости тебя накрывал кринж, и один фейк.|Adult context, clear rules|
|Flag / holiday|Заказывает общее такси только до своего подъезда.|Заказывает общее такси после курантов только до своего подъезда.|No unrelated season leakage|
|Story / holiday|Плаксик подарил кому-то полотенце.|На Тайном Санте кто-то получил ключ с биркой «не открывать до 2027-го».|Unresolved, visualizable fictional hook|

Competitive principles: TOZ and similar party cards are conversational rather than lectures; Heads Up/Charades use quick familiar outcomes, 5 Second Rule rewards accessible classes under time, Taboo/Alias need meaningful prohibited associations, Two Truths and a Lie must present three claims, and Quiplash/Drawful let players decide the punchline instead of prescribing a joke. Source links are already documented in V26 comparison. New internet references use established formats, not invented factual claims or fake real memetic events. Creative contexts are fictional prompts.

## Validation
- test.mjs actual V24 selectors (moodPrompts, moodSpyPlaces, freshDeck, trendingDeck, newPartyDeck): 2/2 pass. Exact original values occur once, 115 replacement payloads appear once, no count change, no in-deck duplication, no revised festive/adult values leak into ordinary mix.
- Exact payload schema maintained: Spy 1 location + 6 distinct roles; Imposter two distinct terms; Sync 3 options; Alias 3 distinct taboo cues; Wrong 1 prompt + valid correct answer; Identity word + category; Charades at most 3 words; Five Seconds starts “Три ”.
- Additional normalized-prompt scan across all stock moods reported zero collisions for new prompts; Wrong answers scan found no same-mood collisions for revised answer aliases. No overlap with 57 previous V26 stock substitutions.
- Test uses V24 selectors then the overlay rather than edited UI; this verifies data correctness, not a new physical-device or production browser test. The next integration owner should run full test/build plus browser route verification. No online parity or constructor changes in this artifact. No media fetched or generated; no claim that all 2026 trends were reverified in this pass.
