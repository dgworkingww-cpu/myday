insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-12-13-myday-workspace-redesign',
  'Новый интерфейс MyDay',
  'Обновились все вкладки, формы и разбор документов. На широком экране календарь видно рядом с планом дня. Обе темы получили общую визуальную систему.'
)
on conflict (release_id) do nothing;
