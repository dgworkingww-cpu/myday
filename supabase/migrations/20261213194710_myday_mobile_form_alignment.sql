insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-12-13-myday-mobile-form-alignment',
  'Ровные поля в мобильном MyDay',
  'Поля даты и времени теперь выровнены в настройках, расписании, задачах и событиях.'
)
on conflict (release_id) do nothing;
