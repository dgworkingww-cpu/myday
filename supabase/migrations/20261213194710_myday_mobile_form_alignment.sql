insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-12-13-myday-mobile-form-alignment',
  'План дня и отмена выполнения',
  'На экране дня виден прогресс задач. Случайную отметку можно отменить в течение 8 секунд. Добавлены плавные переходы и выровнены поля даты и времени.'
)
on conflict (release_id) do nothing;
