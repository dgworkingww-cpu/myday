-- Final user-facing announcement for the shipped AI-assisted timetable import.
insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-11-30-ai-schedule-import',
  'Умный импорт расписания',
  'Загружай расписание из Excel, Word, PDF, CSV или фото. MYDAY может дополнительно разобрать документ ИИ, проверить группу, дни и чётность недель, а сканы PDF распознаёт локально. Перед сохранением всегда доступен предпросмотр.'
)
on conflict (release_id) do update
set title = excluded.title,
    message = excluded.message;
