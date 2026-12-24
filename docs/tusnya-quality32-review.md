# Svoyak quality32: second adult and weak-content editorial review

Exact baseline: released quality31 / local party-inline-v19, frozen as tusnya-v25-quality-merge. Scope: standalone only; previous versions, including MyDay14 and Hub24, unchanged; no database edits, no media downloads, no protected music, no invented memes. New online rooms opt into catalog32, new local games use party-inline-v20.

## Audit of every existing adult theme (55 questions, 11 themes)
| Theme | Decision | Why |
| --- | --- | --- |
| Кино, которое при маме не включали | Reserve | Old classic trivia, no primary-source link, several school-level guesses. Replaced with current 18+ cinema and modern adult comedies. |
| Корзина в 3 ночи | Reserve | Repetitive novelty-store catalogue; not genuinely adult. |
| Утро без алиби | Reserve | Unrelated rubber ducks, toilet-paper number trivia masquerading as adult. |
| Свадебный тамада плачет | Reserve | Mostly historic numeric records, low emotional payoff. |
| Netflix: ну и свидание | Reserve | Several niche, generic plot details; replaced by recognisable or locally relevant films and current sources. |
| Реалити без здравого смысла | Revise | Four stronger verified dating-reality mechanics retained; replace obscure contestant headcount with 2026 Age of Attraction hiding dates' ages; reorder difficulty. |
| Бармен не виноват | Revise | Five actual IBA names retained, wording tightened to explicit official-list question (not subjective word association); no drinking task or recipes. |
| Подарок бывшим | Reserve | Another novelty-store list, doesn't belong in 18+. |
| Флирт по версии интернета | Reserve | Ordinary meme facts with artificial romantic wording, cross-category repeated answers. |
| Сериал на красном флаге | Reserve | Only one source attached and weak subjective interpretations. |
| Факты, от которых неудобно даже ведущему | Revise | Four source-backed embarrassing facts retained; replace second question about the same discontinued continuous-kiss record with 2025 Sotheby's $12.11m fully functional gold toilet. |

## Second-pass quality gate across other contexts
- Reserve five smart text themes (25 prompts): “Логика на вечеринке” (school arithmetic), “Дело об исчезнувшей пицце” (fractions/geometry), “Нейминг: Шлакоблокунь после работы” (text-only word-fusion instead of actual visual rebuses), “Дорожный абсурд” (unclear perspective), “Абсурд без табличек” (obvious/ambiguous conclusions).
- Reserve three memes themes (15): “Криминалистика ленты” (repeat context), “Рунет, не словарь” and “Геймер с нулевой аурой” (slang school-style definition quizzes). **No meme recency buckets changed**, no current trends invented. Retain all actual visual meme/rebus topics, even when some answers repeat a textual fact; prior requirement is to retain all actual media.
- Reserve three party themes (15): “Кино и полнейший дурдом” (old general nostalgia instead of youth), “Маркетинг под градусом абсурда” (obvious advertising slogans), “Нейрозоопарк без нейросети” (text-only/weak animal trivia). These remain recoverable in historical rev31.

## Replacement quality and source method
7 newly authored complete five-tier adult themes (35 cards), 2 new replacement facts in retained themes, 5 IBA prompts reworded, and 4 retained dating facts reordered. Direct primary evidence per question: official producers/streaming platforms Premier, Wink, Sony Pictures, Amazon, Netflix; current VK and Tinder pressrooms; museum and official scientific institutions NOAA, Smithsonian, Monterey Bay Aquarium, Australian Museum; Guinness World Records. The user can open the primary-source link *after* answering. No fictitious trend labels; 2026 Russian product/show facts and international survey results are explicitly scoped. Tinder surveys are not claims about Russians as a whole; 2026 cinema facts use direct official platform descriptions, not invented scenes. Earlier historical museum/art/records are identified by their actual years, not marketed as newly viral.

All new cards have an objective, single accepted answer, short prompts (<=150 characters) and four distinct options. Difficulty changes from more familiar/easier clues to less familiar details within each theme; editorial assessment only, not a measured real-company calibration. Explicit adult opt-in required; no graphic visuals, no coerced tasks or private participant disclosures. In a competitive quiz adult topics are provocative factual trivia rather than an arbitrary judgment about a participant. This is separate from Truth or Dare's personal questions.

### Example before → after
- “Что умеет огурец Archie McPhee?” → “В шоу «Дикие ягодки» (2026) пару подбирали по чему?” → корзине Wildberries.
- “Сколько участниц соревновалось в Let's Marry Harry?” → “В Age of Attraction участники не знают одного параметра друг друга. Какого?” → точного возраста.
- “Сколько часов длился непрерывный поцелуй?” (already asked same episode) → “На аукционе Sotheby’s «America» продали за $12,11 млн. Что это было?” → золотой унитаз.
- “В каталоге Archie McPhee есть автомобильная вонючка в форме ломтика чего?” → “Арт-объект «жестокий презерватив» на выставке Rubbers. Из чего он?” → кольчуга с шипами.
- Text-only cat + toast fusion → withheld; actual original visual rebuses stay exactly the same.
- “Что такое тильт?” → withheld; existing source-backed meme registry and multimedia quizzes preserved.

## Exact counts
- 19 five-tier low-quality themes / 95 cards withheld only from *new* games.
- 35 genuinely new standalone cards + 2 unique replacements, 5 precise IBA question rewrites; historical active cards remain exact.
- Current 927 cards / 160 themes vs 987 / 172 before. 446 text, 59 licensed audio, 100 silent videos, 322 photos; all 475 media files and their question data unchanged.
- 10 full adult themes (50 questions, from 11/55), 9 smart eligible themes (45 questions plus other variants), 24 memes, 94 party, 21 holiday; Mix excludes 18+ and holiday.
- The complete new/held/revised rows, options, solutions and exact source URLs are included in tusnya-quality32-review.json. No increased tally through aliases or tag duplication.

## Limitations
Some modern media/fiction names are more familiar than others; jokes and difficulty need testing with Dmitry's real friends. The audit is targeted, not a claim that all 927 questions are now funny. No real TikTok access, physical iPhone or live cross-device Telegram game used in the isolated candidate. Actual browser tests exercise the real app entry point with local files/mocked identities and speech callback, not production access. New text correctly falls back to native reader using the current exact prompt; no old audio attached, no speech generated or played for test.
