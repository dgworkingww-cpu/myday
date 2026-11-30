-- User-facing announcement for the restored MYDAY component styles.
insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-11-30-button-design-restored',
  'Оформление MYDAY исправлено',
  'Исправили оформление кнопок, переключателей и элементов управления. Интерфейс снова использует единые размеры, отступы и скругления на основных экранах.'
)
on conflict (release_id) do nothing;
