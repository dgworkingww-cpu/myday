-- User-facing note for the MYDAY React app becoming the primary Telegram entry point.
insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-12-03-myday-react-primary',
  'Обновлённый интерфейс MYDAY',
  'Основная кнопка запуска MYDAY в Telegram теперь открывает обновлённый интерфейс. Задачи, расписание и другие данные продолжают синхронизироваться с вашим профилем. Прежняя версия пока сохранена по старой веб-ссылке.'
)
on conflict (release_id) do nothing;
