-- User-facing announcement for better conversational context handling.
insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-12-02-myday-context-intelligence',
  'MYDAY лучше понимает контекст',
  'MYDAY лучше понимает короткие ответы, продолжение диалога, исправления, разговорную речь и несколько просьб в одном сообщении. История недавних обращений помогает не терять смысл фраз вроде «перенеси это на завтра».'
)
on conflict (release_id) do nothing;
