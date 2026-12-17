insert into public.myday_release_updates (release_id, title, message)
values ('2026-12-17-myday-day-focus', 'Ближайшее событие на главной',
'Нажмите на запись под датой, чтобы перейти к ней в расписании. Мы освободили место для дел в календаре и собрали инструменты в один список в разделе «Ещё».')
on conflict (release_id) do nothing;
