-- User-facing announcement: release notes are now structured for quick reading.
insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-11-29-clear-release-notes',
  'Обновления MYDAY стали понятнее',
  'Новости об изменениях теперь приходят короткими пронумерованными пунктами. В каждом сообщении отдельно показано, что нового и чем это полезно. Технические подробности и внутренние данные пользователям не отправляются.'
)
on conflict (release_id) do nothing;
