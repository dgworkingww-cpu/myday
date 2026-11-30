-- User-facing announcement for more reliable timetable recognition.
insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-11-30-smarter-schedule-import',
  'Импорт расписания стал точнее',
  'MYDAY лучше распознаёт обозначения учебных групп, проверяет найденную группу по источнику, учитывает воскресенье и показывает сомнительные строки. Пары с пересечением по времени больше не добавляются молча.'
)
on conflict (release_id) do nothing;
