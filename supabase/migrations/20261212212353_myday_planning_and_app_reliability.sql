insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-12-12-myday-planning-and-app-reliability',
  'Планирование и синхронизация MYDAY',
  'Исправили приоритеты и недельные итоги в боте, восстановили ссылку на разбор документов и улучшили работу планировщика без интернета. Формы удобнее открывать и закрывать с клавиатуры. Интерфейс можно увеличить жестом.'
)
on conflict (release_id) do nothing;
