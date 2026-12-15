insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-12-15-myday-motion',
  'Анимации в MyDay',
  'На всех вкладках появились плавные волны и световые кольца. Значки меню прорисовываются при переключении, а завершение задачи отмечается вспышкой цветных точек. Анимации учитывают системную настройку уменьшения движения.'
)
on conflict (release_id) do nothing;
