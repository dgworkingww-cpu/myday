insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-12-13-myday-today-redesign',
  'Мой день стал проще',
  'На экране дня занятия, смены и события собраны по времени. Просроченные задачи остаются на виду, а при добавлении задачи срок можно выбрать одним нажатием.'
)
on conflict (release_id) do nothing;
