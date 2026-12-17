insert into public.myday_release_updates (release_id, title, message)
values ('2026-12-17-myday-quick-settings', 'Быстрые настройки и план дня',
'Настройки собраны в четыре раздела. Домашние задания видны на главной, задачи можно отмечать в календаре, а недели листать в расписании.')
on conflict (release_id) do nothing;
