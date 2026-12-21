import { useCallback, useEffect, useRef, useState } from "react";
import { CloudSyncError, getLocalProfileKey, isCloudAvailable, loadCloudProfile, saveCloudProfile } from "../platform/cloud";
import { createEmptyProfile, hasMeaningfulProfileData, mergeProfileChanges, normalizeProfile, type MydayProfile } from "../types/profile";

type SyncState = "loading" | "synced" | "local" | "syncing" | "error";
const baseKey = () => getLocalProfileKey() + ":sync-base";
const revisionKey = () => getLocalProfileKey() + ":sync-revision";

const ephemeralMessage = "Браузер не сохраняет изменения. Скачай резервную копию перед закрытием.";
function readCache(key: string) {
  try { return window.localStorage.getItem(key); } catch { return null; }
}
function writeCache(key: string, value: string) {
  try { window.localStorage.setItem(key,value); return true; } catch { return false; }
}
function cacheReadable() {
  try { window.localStorage.getItem(getLocalProfileKey()); return true; } catch { return false; }
}

function readLocal(): MydayProfile {
  try {
    const raw = readCache(getLocalProfileKey());
    if (raw) return normalizeProfile(JSON.parse(raw));
    // Preserve the pre-account-scoped cache as a migration source, never overwrite it.
    const legacy = window.Telegram?.WebApp?.initDataUnsafe?.user?.id ? readCache("myday2") : null;
    return legacy ? normalizeProfile(JSON.parse(legacy)) : createEmptyProfile();
  } catch { return createEmptyProfile(); }
}

function readBase(): MydayProfile {
  try {
    const raw = readCache(baseKey());
    return raw ? normalizeProfile(JSON.parse(raw)) : createEmptyProfile();
  } catch { return createEmptyProfile(); }
}

const hasMeaningfulData = hasMeaningfulProfileData;
export function useProfile() {
  const [profile, setProfile] = useState<MydayProfile>(() => readLocal());
  const [syncState, setSyncState] = useState<SyncState>("loading");
  const [syncMessage, setSyncMessage] = useState("Загружаем твой профиль…");
  const [cacheFailed, setCacheFailed] = useState(()=>!cacheReadable());
  const lastCacheFailed=useRef(cacheFailed);
  const revision = useRef(Number(readCache(revisionKey()) || 0));
  const baseProfile = useRef(readBase());
  const profileRef = useRef(profile);
  const dirty = useRef(false);
  const loading = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const saving = useRef(false);
  const mounted = useRef(true);
  const localExists = useRef(!!readCache(getLocalProfileKey()) || !!(window.Telegram?.WebApp?.initDataUnsafe?.user?.id && readCache("myday2")));

  const persistLocal = useCallback((next: MydayProfile) => {
    profileRef.current = next;
    setProfile(next);
    const failed=!writeCache(getLocalProfileKey(),JSON.stringify(next));
    lastCacheFailed.current=failed;
    setCacheFailed(failed);
    if(failed&&!isCloudAvailable()){
      setSyncMessage(ephemeralMessage);
      setSyncState("error");
    }
  }, []);

  const pushLatest = useCallback(async () => {
    if (!isCloudAvailable()) {
      dirty.current = false;
      setSyncState(lastCacheFailed.current?"error":"local");
      setSyncMessage(lastCacheFailed.current?ephemeralMessage:"Локально сохранено · открой через Telegram для синхронизации");
      return;
    }
    if (loading.current || saving.current || !dirty.current) return;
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
          writeCache(baseKey(), JSON.stringify(snapshot));
          writeCache(revisionKey(), String(nextRevision));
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
          writeCache(baseKey(), JSON.stringify(normalizedRemote));
          writeCache(revisionKey(), String(revision.current));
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
    dirty.current = true;
    localExists.current = true;
    const cloud = isCloudAvailable();
    setSyncState(cloud ? "syncing" : "local");
    setSyncMessage(cloud ? "Сохраняем изменения…" : "Сохранено на этом устройстве");
    persistLocal(next);
    if (!cloud) return;
    if (timer.current !== undefined) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      timer.current = undefined;
      void pushLatest();
    }, 850);
  }, [persistLocal, pushLatest]);

  const pullLatest = useCallback(async (background = false) => {
    if (loading.current || saving.current) return;
    if (!isCloudAvailable()) {
      if (!background) {
        setSyncState(lastCacheFailed.current?"error":"local");
        setSyncMessage(lastCacheFailed.current?ephemeralMessage:"Локальный режим · открой через Telegram для синхронизации");
      }
      return;
    }

    loading.current = true;
    if (!background) {
      setSyncState("loading");
      setSyncMessage("Проверяем облачный профиль…");
    }
    let pushAfterLoad = false;
    try {
      const remote = await loadCloudProfile();
      if (!mounted.current) return;
      const remoteProfile = remote.data ? normalizeProfile(remote.data) : createEmptyProfile();
      const localProfile = profileRef.current;
      const localChanged = dirty.current ||
        (localExists.current && JSON.stringify(localProfile) !== JSON.stringify(baseProfile.current));

      // A load can finish after the user has edited a cached profile. Merge
      // against the previous shared snapshot before moving the revision forward.
      const merged = remote.data
        ? (localChanged ? mergeProfileChanges(remoteProfile, localProfile, baseProfile.current) : remoteProfile)
        : ((dirty.current || hasMeaningfulData(localProfile)) ? localProfile : remoteProfile);

      revision.current = remote.revision;
      baseProfile.current = remoteProfile;
      writeCache(baseKey(), JSON.stringify(remoteProfile));
      writeCache(revisionKey(), String(remote.revision));
      if (JSON.stringify(merged) !== JSON.stringify(localProfile) || !localExists.current) persistLocal(merged);
      dirty.current = JSON.stringify(merged) !== JSON.stringify(remoteProfile);
      pushAfterLoad = dirty.current;
      if (!dirty.current) {
        setSyncState("synced");
        setSyncMessage("Синхронизация включена");
      }
    } catch (error) {
      pushAfterLoad = background && dirty.current && mounted.current;
      if (!background && mounted.current) {
        setSyncState("error");
        setSyncMessage(error instanceof Error ? error.message : "Не удалось загрузить профиль");
      }
    } finally {
      loading.current = false;
      if (pushAfterLoad) void pushLatest();
    }
  }, [persistLocal, pushLatest]);

  const retrySync = useCallback(async () => {
    if (dirty.current) await pushLatest();
    else await pullLatest();
  }, [pullLatest, pushLatest]);

  useEffect(() => {
    mounted.current = true;
    void pullLatest();
    return () => {
      mounted.current = false;
      if (timer.current !== undefined) window.clearTimeout(timer.current);
    };
  }, [pullLatest]);

  useEffect(() => {
    const refresh = () => {
      if (document.visibilityState !== "visible") return;
      if (dirty.current) void pushLatest();
      else void pullLatest(true);
    };
    window.addEventListener("online", refresh);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.removeEventListener("online", refresh);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [pullLatest, pushLatest]);

  return { profile, updateProfile, syncState, syncMessage, retrySync, temporaryOnly:cacheFailed&&!isCloudAvailable() };
}
