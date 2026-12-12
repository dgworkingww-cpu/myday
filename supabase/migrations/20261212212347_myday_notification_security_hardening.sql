-- Reliable update delivery and safer request/resource handling.
insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-12-04-myday-reliable-updates-security',
  'Надёжные обновления и защита данных',
  'Уведомления о новых версиях теперь обрабатываются в первую очередь, чтобы не теряться за обычными напоминаниями. Если Telegram временно не принимает сообщение, доставка возвращается на повторную попытку. Усилены ограничения на обработку файлов, запросов и внешних ссылок.'
)
on conflict (release_id) do nothing;
