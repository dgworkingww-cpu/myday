import { useCallback, useEffect, useRef, useState } from "react";
import { CloudSyncError, getLocalProfileKey, isCloudAvailable, loadCloudProfile, saveCloudProfile } from "../platform/cloud";
import { createEmptyProfile, hasMeaningfulProfileData, mergeProfileChanges, normalizeProfile, type MydayProfile } from "../types/profile";

type SyncState = "loading" | "synced" | "local" | "syncing" | "error";
const baseKey = () => getLocalProfileKey() + ":sync-base";
const revisionKey = () => getLocalProfileKey() + ":sync-revision";

function readLocal(): MydayProfile {
  try {
    const raw = localStorage.getItem(getLocalProfileKey());
    if (raw) return normalizeProfile(JSON.parse(raw));
    // Preserve the pre-account-scoped cache as a migration source, never overwrite it.
    const legacy = window.Telegram?.WebApp?.initDataUnsafe?.user?.id ? localStorage.getItem("myday2") : null;
    return legacy ? normalizeProfile(JSON.parse(legacy)) : createEmptyProfile();
  } catch { return createEmptyProfile(); }
}

function readBase(): MydayProfile {
  try {
    const raw = localStorage.getItem(baseKey());
    return raw ? normalizeProfile(JSON.parse(raw)) : createEmptyProfile();
  } catch { return createEmptyProfile(); }
}

const hasMeaningfulData = hasMeaningfulProfileData;
export function useProfile() {
  const [profile, setProfile] = useState<MydayProfile>(() => readLocal());
  const [syncState, setSyncState] = useState<SyncState>("loading");
  const [syncMessage, setSyncMessage] = useState("Загружаем твой профиль…");
  const revision = useRef(Number(localStorage.getItem(revisionKey()) || 0));
  const baseProfile = useRef(readBase());
  const profileRef = useRef(profile);
  const dirty = useRef(false);
  const mutation = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  const saving = useRef(false);
  const mounted = useRef(true);
  const localExists = useRef(!!localStorage.getItem(getLocalProfileKey()) || !!(window.Telegram?.WebApp?.initDataUnsafe?.user?.id && localStorage.getItem("myday2")));

  const persistLocal = useCallback((next: MydayProfile) => {
    profileRef.current = next;
    setProfile(next);
    try { localStorage.setItem(getLocalProfileKey(), JSON.stringify(next)); }
    catch {
      setSyncMessage("Не удалось сохранить локальную копию. Освободи место в памяти браузера.");
      setSyncState("error");
    }
  }, []);

  const pushLatest = useCallback(async () => {
    if (!isCloudAvailable()) {
      dirty.current = false;
      setSyncState("local");
      setSyncMessage("Локально сохранено · открой через Telegram для синхронизации");
      return;
    }
    if (saving.current || !dirty.current) return;
    saving.current = true;
    setSyncState("syncing");
    setSyncMessage("Синхронизируем с Telegram…");
    let savedSnapshot = false;
    try {
      for (let attempt = 0; attempt < 3; attempt += 1) {
        const snapshot = profileRef.current;
        try {
          const nextRevision = await saveCloudProfile(snapshot, revision.current);
          revision.current = nextRevision;
          baseProfile.current = snapshot;
          savedSnapshot = true;
          localStorage.setItem(baseKey(), JSON.stringify(snapshot));
          localStorage.setItem(revisionKey(), String(nextRevision));
          if (JSON.stringify(profileRef.current) === JSON.stringify(snapshot)) {
            dirty.current = false;
            if (mounted.current) {
              setSyncState("synced");
              setSyncMessage("Синхронизация включена");
            }
          }
          return;
        } catch (error) {
          if (!(error instanceof CloudSyncError) || error.status !== 409) throw error;
          const remote = error.payload.data;
          if (!remote || typeof remote !== "object") throw new Error("Облако вернуло пустую конфликтующую версию");
          revision.current = Number(error.payload.revision) || revision.current;
          const normalizedRemote = normalizeProfile(remote);
          const merged = mergeProfileChanges(normalizedRemote, profileRef.current, baseProfile.current);
          baseProfile.current = normalizedRemote;
          localStorage.setItem(baseKey(), JSON.stringify(normalizedRemote));
          localStorage.setItem(revisionKey(), String(revision.current));
          persistLocal(merged);
          dirty.current = true;
          if (attempt === 2) throw new Error("Не удалось завершить синхронизацию после трёх попыток");
        }
      }
    } catch (error) {
      if (mounted.current) {
        setSyncState("error");
        setSyncMessage(error instanceof Error ? error.message : "Ошибка синхронизации");
      }
    } finally {
      saving.current = false;
      if (savedSnapshot && dirty.current && mounted.current && timer.current === undefined) {
        timer.current = window.setTimeout(() => {
          timer.current = undefined;
          void pushLatest();
        }, 1800);
      }
    }
  }, [persistLocal]);

  const updateProfile = useCallback((updater: (current: MydayProfile) => MydayProfile) => {
    const next = normalizeProfile(updater(profileRef.current));
    mutation.current += 1;
    dirty.current = true;
    localExists.current = true;
    persistLocal(next);
    setSyncState(isCloudAvailable() ? "syncing" : "local");
    setSyncMessage(isCloudAvailable() ? "Сохраняем изменения…" : "Сохранено на этом устройстве");
    if (timer.current !== undefined) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      timer.current = undefined;
      void pushLatest();
    }, 850);
  }, [persistLocal, pushLatest]);

  const retrySync = useCallback(async () => {
    if (dirty.current) {
      await pushLatest();
      return;
    }
    if (!isCloudAvailable()) {
      setSyncState("local");
      setSyncMessage("Открой MYDAY через Telegram, чтобы проверить облако");
      return;
    }
    setSyncState("loading");
    setSyncMessage("Проверяем облачный профиль…");
    try {
      const remote = await loadCloudProfile();
      const normalized = normalizeProfile(remote.data || createEmptyProfile());
      revision.current = remote.revision;
      baseProfile.current = normalized;
      localStorage.setItem(baseKey(), JSON.stringify(normalized));
      localStorage.setItem(revisionKey(), String(remote.revision));
      persistLocal(normalized);
      setSyncState("synced");
      setSyncMessage("Синхронизация включена");
    } catch (error) {
      setSyncState("error");
      setSyncMessage(error instanceof Error ? error.message : "Не удалось подключиться к облаку");
    }
  }, [persistLocal, pushLatest]);

  // Live pull: the bot writes to the same profile, so returning to the app
  // (or an interval while visible) should refresh remote changes. Failures stay
  // silent here — retrySync remains the place where errors surface to the user.
  const pullRemote = useCallback(async () => {
    if (!isCloudAvailable()) return;
    if (saving.current || dirty.current || document.hidden) return;
    try {
      const remote = await loadCloudProfile();
      if (!mounted.current || saving.current || dirty.current) return;
      revision.current = remote.revision;
      const remoteProfile = remote.data ? normalizeProfile(remote.data) : createEmptyProfile();
      const localProfile = profileRef.current;
      const localChanged = localExists.current && JSON.stringify(localProfile) !== JSON.stringify(baseProfile.current);
      const remoteChanged = JSON.stringify(remoteProfile) !== JSON.stringify(baseProfile.current);
      if (localChanged || remoteChanged) {
        const merged = mergeProfileChanges(remoteProfile, localProfile, baseProfile.current);
        baseProfile.current = remoteProfile;
        localStorage.setItem(baseKey(), JSON.stringify(remoteProfile));
        localStorage.setItem(revisionKey(), String(remote.revision));
        persistLocal(merged);
        dirty.current = JSON.stringify(merged) !== JSON.stringify(remoteProfile);
        if (dirty.current) {
          if (timer.current !== undefined) window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => {
            timer.current = undefined;
            void pushLatest();
          }, 600);
        }
      }
      if (dirty.current) return;
      setSyncState("synced");
      setSyncMessage("Синхронизация включена");
    } catch { /* silent: transient poll failures must not alarm the user */ }
  }, [persistLocal, pushLatest]);

  useEffect(() => {
    mounted.current = true;
    const mutationAtStart = mutation.current;
    let cancelled = false;
    const sync = async () => {
      if (!isCloudAvailable()) {
        setSyncState("local");
        setSyncMessage("Локальный режим · открой через Telegram для синхронизации");
        return;
      }
      try {
        const remote = await loadCloudProfile();
        if (cancelled) return;
        revision.current = remote.revision;
        const remoteProfile = remote.data ? normalizeProfile(remote.data) : createEmptyProfile();
        const localProfile = profileRef.current;
        const localChanged = localExists.current && JSON.stringify(localProfile) !== JSON.stringify(baseProfile.current);

        if (!remote.data) {
          baseProfile.current = remoteProfile;
          localStorage.setItem(baseKey(), JSON.stringify(remoteProfile));
          localStorage.setItem(revisionKey(), String(remote.revision));
          if (hasMeaningfulData(localProfile)) {
            dirty.current = true;
            setSyncMessage("Сохраняем существующие данные в облако…");
            timer.current = window.setTimeout(() => {
              timer.current = undefined;
              void pushLatest();
            }, 250);
            return;
          }
          persistLocal(remoteProfile);
          dirty.current = false;
          setSyncState("synced");
          setSyncMessage("Облачный профиль создан");
          return;
        }

        if (mutation.current !== mutationAtStart || dirty.current || localChanged) {
          const merged = mergeProfileChanges(remoteProfile, localProfile, baseProfile.current);
          baseProfile.current = remoteProfile;
          localStorage.setItem(baseKey(), JSON.stringify(remoteProfile));
          localStorage.setItem(revisionKey(), String(remote.revision));
          persistLocal(merged);
          dirty.current = JSON.stringify(merged) !== JSON.stringify(remoteProfile);
          if (dirty.current) {
            setSyncMessage("Объединяем локальные изменения с облаком…");
            timer.current = window.setTimeout(() => {
              timer.current = undefined;
              void pushLatest();
            }, 300);
          } else {
            setSyncState("synced");
            setSyncMessage("Синхронизация включена");
          }
          return;
        }

        baseProfile.current = remoteProfile;
        localStorage.setItem(baseKey(), JSON.stringify(remoteProfile));
        localStorage.setItem(revisionKey(), String(remote.revision));
        persistLocal(remoteProfile);
        dirty.current = false;
        setSyncState("synced");
        setSyncMessage("Синхронизация включена");
      } catch (error) {
        if (cancelled) return;
        setSyncState("error");
        setSyncMessage(error instanceof Error ? error.message : "Не удалось загрузить профиль");
      }
    };
    void sync();
    return () => {
      cancelled = true;
      mounted.current = false;
      if (timer.current !== undefined) window.clearTimeout(timer.current);
    };
  }, [persistLocal, pushLatest]);

  useEffect(() => {
    const onOnline = () => { if (dirty.current) void pushLatest(); };
    const onVisible = () => {
      if (document.visibilityState === "visible") void pullRemote();
    };
    window.addEventListener("online", onOnline);
    window.addEventListener("focus", onVisible);
    document.addEventListener("visibilitychange", onVisible);
    const poll = window.setInterval(() => { void pullRemote(); }, 30000);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("focus", onVisible);
      document.removeEventListener("visibilitychange", onVisible);
      window.clearInterval(poll);
    };
  }, [pushLatest, pullRemote]);

  return { profile, updateProfile, syncState, syncMessage, retrySync };
}
