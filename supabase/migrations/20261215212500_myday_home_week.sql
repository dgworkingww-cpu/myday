insert into public.myday_release_updates (release_id, title, message)
values ('2026-12-15-myday-home-week', 'Неделя на главном экране',
'Листай неделю на главном экране, выбирай дату и добавляй дела на неё. В настройках рядом с поиском можно включить ближайшие семь дней и скрыть лишние блоки.')
on conflict (release_id) do nothing;
