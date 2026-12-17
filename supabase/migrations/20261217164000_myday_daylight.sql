insert into public.myday_release_updates (release_id, title, message)
values ('2026-12-17-myday-daylight', 'Новый облик MyDay',
'Обновлены все пять разделов, настройки и формы. Кольцо на главной показывает выполнение задач или прошедшую часть дня. Анимации учитывают настройку уменьшения движения.')
on conflict (release_id) do nothing;
