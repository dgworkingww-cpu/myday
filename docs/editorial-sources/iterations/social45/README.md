# V35 social45 — происхождение локальной редакторской замены

Независимый гейт: 25 карточек, 22 обычных и 3 конструктора. Связаны accepted25.json, 17 точных URL, фактические runtime строки из изолированного V34+V45 и SHA проверки селекторов. Все источники — форма или контекст; никакие оригинальные мемные изображения/музыка/ролики и права не добавлены. Вымышленные ситуации не являются описаниями реальных роликов.

Memepedia 18.11 и 30.11 подтверждает реакционный шаблон бабуина и ноябрьские игровые мемы; Коммерсант 14.12 и Медиалогия — годовой контекст, не живая телеметрия TikTok. Витрины RadarHit/Trendys отражают только свою выборку. Экивоки — индексированное описание механики, не исходные задания. Локальные Phone/Lie не расходятся с Hub: онлайн получает свободные тексты/фразы самих игроков. Встроенный онлайн-банк не менялся.

Проверки:

```bash
python scripts/check-tusnya-social45-source-links.py
python scripts/check-tusnya-social45-source-links.py --inventory path/to/frozen-v45-inventory.json
python scripts/check-tusnya-social45-source-links.py --combined-inventory path/to/combined-v35-inventory.json
python -m unittest discover -s tests -p test_tusnya_social45_source_links.py -v
```
