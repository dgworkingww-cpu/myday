/**
 * Transitional profile contract.
 * Keep these fields aligned with the existing Supabase myday-sync payload.
 * Do not change server persistence or Telegram identity during UI migration.
 */
export interface MydayTask {
  id: string;
  title: string;
  desc?: string;
  space?: "study" | "work" | "personal";
  cat?: string;
  due?: string;
  prio?: number;
  status?: number;
}

export interface MydayLesson {
  id: string;
  subj: string;
  s: string;
  e: string;
  room?: string;
}

export interface MydayProfile {
  v?: number;
  settings?: Record<string, unknown>;
  sched?: Record<string, unknown>;
  scheduleConfig?: Record<string, unknown>;
  workConfig?: Record<string, unknown>;
  tasks?: MydayTask[];
  hw?: Array<Record<string, unknown>>;
  subjects?: Array<Record<string, unknown>>;
  events?: Array<Record<string, unknown>>;
  inbox?: Array<Record<string, unknown>>;
  exc?: Array<Record<string, unknown>>;
  habits?: Array<Record<string, unknown>>;
  [key: string]: unknown;
}

export interface CloudProfileSnapshot {
  data: MydayProfile;
  revision: number;
}