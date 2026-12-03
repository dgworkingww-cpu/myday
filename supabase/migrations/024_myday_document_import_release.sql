-- User-facing announcement for the document import bridge in the MYDAY React app.
insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-12-02-myday-document-import',
  'Импорт документов в MYDAY',
  'В MYDAY появился удобный переход к разбору документов: загружай PDF или фотографию, проверь распознанный текст и предложения по задачам и расписанию, затем сохрани только нужное. После обработки можно вернуться в приложение.'
)
on conflict (release_id) do nothing;
