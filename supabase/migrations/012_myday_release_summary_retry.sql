-- Re-queue a clear implementation summary for existing profiles.
-- The explicit backfill makes this resilient if a profile existed before the
-- release trigger was installed or a previous announcement was missed.
insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-11-29-myday-feature-summary-retry',
  'Что нового в MYDAY',
  'Добавлена голосовая и текстовая разгрузка головы: бот сортирует мысли и показывает предварительный разбор перед сохранением. Появился выбор трёх главных задач на день. Большие задачи можно разбить на этапы. Бот предупреждает о близких и просроченных сроках. Можно получить карточку подготовки к предмету с домашними заданиями, задачами и событиями. Доступен недельный обзор задач. В ежедневном плане появились ориентировочная длительность и подсказка, с чего начать. Уведомления об обновлениях стали понятнее и короче. Некоторые оценки пока работают по правилам, а не обучаются на истории; остальные функции из списка 15 ещё в разработке.'
)
on conflict (release_id) do nothing;

insert into public.myday_release_deliveries (release_id, telegram_id)
select '2026-11-29-myday-feature-summary-retry', p.telegram_id
from public.myday_profiles p
where p.telegram_id > 0
  and coalesce(p.data #>> '{settings,notifications,updates}', 'true') <> 'false'
on conflict (release_id, telegram_id) do nothing;
