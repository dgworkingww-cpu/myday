-- Clean up synthetic Telegram identities left by earlier CI validation runs.
-- These IDs were used only as test fixtures and have no corresponding Telegram chats.
delete from public.myday_profiles
where telegram_id in (
  4000000000000000,
  4000000000000001,
  9007199254740000,
  9007199254740001
);
