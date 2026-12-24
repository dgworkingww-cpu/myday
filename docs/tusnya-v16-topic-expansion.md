# V16 local topic expansion — staged, not deployed
Based on exact staged V15 local files; no Supabase, server/Hub or release-local changes. 19 local game tiles now offer strict constructor (20 editorial mechanics: Truth and Dare separately). Svoyak remains its independent current theme selection, not counted in these decks.

|Mechanic|Candidate cards routed|
|---|---:|
|Я никогда не|117|
|Правда|84|
|Действие|79|
|Кто из нас|117|
|Крокодил|97|
|Пять секунд|38|
|Скажи иначе|24|
|Две правды и ложь|33|
|Шпион|24|
|Красный флаг|113|
|На одной волне|112|
|Кто я|24|
|Самозванец|24|
|Испорченный телефон (text)|44|
|Ответь неправильно|23|
|Аукцион|23|
|Суд|27|
|Мем-подпись|24|
|Оценка|24|
|История|26|
|Total|1077|

All 1077 pass runtime minimum quality. 1085 stable source cards eligible for candidate activation (707 + 190/200 batch05 + 188/200 batch06 passed weighted 8/10 editorial threshold); 22 combined holdout cards remain in source but are not emitted. Batch06 is a separate data-only update; no new gameplay claims. 8 Svoyak cards remain source-only here. Scores are editorial judgments, not verified player feedback. Some sparse topics/all-player decks naturally have no full round available. No fake filler. Existing standard decks remain separate, not silently used as fallback.

Truth/Dare type explicit, wheel disables unselected type. Charades max 3 words. Alias exact three forbidden words. Five Seconds, Identity, Wrong Answer use equal card count per player; exact count multiples, blocked if insufficient. Lie gives one thematic inspiration per player; players still write statements. Spy/Imposter prompt with correct hidden role/pair. Sync actual three choices. Flag exact prompt and established votes. Telephone actual selected text phrase; drawing mode separate, not a fake match for text topic. Auction/Court/Caption/Ranking/Story actual filtered prompt deck. No fabricated media. Game history records only actually displayed prompts/roles, not preselected but unseen cards. Presets per mechanic; old incompatible selections are explicitly rejected, consent not saved. Evening mood path unchanged (constructor unavailable there).
