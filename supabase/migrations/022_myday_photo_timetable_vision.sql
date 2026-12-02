-- User-facing announcement for improved timetable recognition from Telegram photos.
insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-12-02-myday-photo-timetable-vision',
  'Распознавание расписания по фото',
  'MYDAY точнее разбирает фотографии расписаний: распознаёт дни, время занятий, аудитории и разделение на нижнюю и верхнюю недели. Перед добавлением можно проверить найденные пары. Сомнительные строки не сохраняются автоматически.'
)
on conflict (release_id) do nothing;
