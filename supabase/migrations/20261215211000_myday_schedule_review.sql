insert into public.myday_release_updates (release_id, title, message)
values ('2026-12-15-myday-schedule-review', 'Проверка расписания в Telegram',
'Открой /start и выбери «Как загрузить расписание». Перед сохранением можно сверить недели, убрать лишние пары и увидеть пересечения.')
on conflict (release_id) do nothing;
