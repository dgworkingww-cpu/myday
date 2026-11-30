-- User-facing announcement for AI-assisted timetable import.
insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-11-30-ai-schedule-import',
  'Умный импорт расписания',
  'Теперь расписание из файлов можно дополнительно проверить ИИ: он анализирует таблицы, группу, дни недели и чётность. Сканированные PDF распознаются локально на устройстве. Перед сохранением всегда доступен предпросмотр.'
)
on conflict (release_id) do nothing;
