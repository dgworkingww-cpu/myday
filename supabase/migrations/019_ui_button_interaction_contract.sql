-- User-facing note for the MYDAY interface reliability update.
insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-11-30-ui-interaction-reliability',
  'Небольшое обновление интерфейса',
  'Улучшена обработка нажатий в интерфейсе MYDAY. Обновление помогает сделать управление приложением более предсказуемым.'
)
on conflict (release_id) do nothing;
