insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-12-02-myday-schedule-preview-ux',
  'Проверка расписания стала понятнее',
  'После распознавания фото расписание показывается отдельно по верхней и нижней неделям и по дням. Можно открыть исходное фото и сверить сомнительные строки до добавления.'
)
on conflict (release_id) do nothing;
