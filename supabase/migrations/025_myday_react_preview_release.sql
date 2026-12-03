-- User-facing note for the isolated React preview entry point.
insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-12-03-myday-react-preview',
  'Предпросмотр новой версии MYDAY',
  'Для тестирования новой версии MYDAY теперь доступна отдельная команда /preview в Telegram-боте. Она открывает обновлённый интерфейс внутри Telegram. Основная версия приложения и привычная кнопка запуска пока остаются без изменений.'
)
on conflict (release_id) do nothing;
