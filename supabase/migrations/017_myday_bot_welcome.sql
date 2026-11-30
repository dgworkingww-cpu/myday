-- User-facing announcement for the improved Telegram onboarding.
insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-11-30-myday-bot-welcome',
  'Знакомство с MYDAY стало понятнее',
  'Обновили приветствие бота: теперь основные возможности и быстрые действия видны сразу, а подробная инструкция с примерами вынесена отдельно.'
)
on conflict (release_id) do nothing;
