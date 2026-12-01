import { getTelegramInitData } from "./telegram";
import type { CloudProfileSnapshot, MydayProfile } from "../types/profile";

interface MydayPublicConfig {
  supabaseUrl?: string;
  supabaseAnonKey?: string;
  edgeFunctionName?: string;
}

declare global {
  interface Window { MYDAY_CONFIG?: MydayPublicConfig; }
}

export class CloudSyncError extends Error {
  status: number;
  payload: Record<string, unknown>;
  constructor(message: string, status: number, payload: Record<string, unknown> = {}) {
    super(message);
    this.name = "CloudSyncError";
    this.status = status;
    this.payload = payload;
  }
}

function endpoint(): string | null {
  const config = window.MYDAY_CONFIG;
  if (!config?.supabaseUrl || !config.supabaseAnonKey || !config.edgeFunctionName) return null;
  return config.supabaseUrl.replace(/\\/+$/, "") + "/functions/v1/" + config.edgeFunctionName;
}

async function request(action: "load" | "save", data?: MydayProfile, expectedRevision?: number): Promise<Record<string, unknown>> {
  const url = endpoint();
  const initData = getTelegramInitData();
  if (!url) throw new Error("Не настроено подключение к облаку");
  if (!initData) throw new Error("Открой MYDAY через Telegram, чтобы включить синхронизацию");
  const config = window.MYDAY_CONFIG!;
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12_000);
  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: config.supabaseAnonKey! },
      body: JSON.stringify({ action, initData, ...(data ? { data } : {}), ...(expectedRevision !== undefined ? { expectedRevision } : {}) }),
      signal: controller.signal,
    });
  } finally { window.clearTimeout(timeout); }
  const payload = await response.json().catch(() => ({})) as Record<string, unknown>;
  if (response.status === 409 && payload.conflict === true) throw new CloudSyncError("Конфликт версий профиля", 409, payload);
  if (!response.ok || payload.error) throw new CloudSyncError(String(payload.error || "Ошибка облачной синхронизации"), response.status, payload);
  return payload;
}

export async function loadCloudProfile(): Promise<CloudProfileSnapshot> {
  const result = await request("load");
  return { data: result.data as MydayProfile, revision: Number(result.revision) || 0 };
}

export async function saveCloudProfile(data: MydayProfile, revision: number): Promise<number> {
  const result = await request("save", data, revision);
  return Number(result.revision) || revision + 1;
}

export function getLocalProfileKey(): string {
  const userId = window.Telegram?.WebApp?.initDataUnsafe?.user?.id;
  return userId ? "myday2:user:" + userId : "myday2:react-preview";
}

export function isCloudAvailable(): boolean {
  return !!endpoint() && !!getTelegramInitData();
}
