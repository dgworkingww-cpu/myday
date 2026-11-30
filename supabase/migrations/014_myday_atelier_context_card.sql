-- Announce the contextual day card and refined MYDAY appearance.
insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-11-30-myday-atelier-context-card',
  'MYDAY лучше показывает ход дня',
  'На главном экране теперь видно, какое занятие идёт сейчас или начнётся следующим, сколько осталось до конца пары и как продвигается текущее занятие. Тёмная тема стала мягче и лучше сочетается со светлой, анимации стали аккуратнее и не мешают тем, кто включил уменьшение движения.'
)
on conflict (release_id) do nothing;
