-- Announce the current-day schedule default and quieter MYDAY interface.
insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-11-30-myday-today-minimal-interface',
  'MYDAY стал проще',
  'Теперь при открытии расписание автоматически показывает сегодняшний день. Главный экран стал спокойнее: меньше кнопок, компактный индикатор прогресса и быстрые действия. Редкие параметры и дополнительные инструменты собраны в разделе «Расширенные настройки». Также исправлено сохранение даты выполнения задачи из Telegram с учётом часового пояса профиля.'
)
on conflict (release_id) do nothing;
