-- User-facing note for broader timetable import support across educational institutions.
insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-12-03-myday-universal-schedules',
  'Поддержка расписаний разных учебных заведений',
  'MYDAY расширяет распознавание расписаний: поддерживаются разные форматы кодов учебных групп, структуры таблиц вузов и колледжей, потоки и подгруппы, а также циклы и варианты недель. Перед добавлением расписание показывается для проверки.'
)
on conflict (release_id) do nothing;
