export type TaskSpace = "study" | "work" | "personal";

export interface MydayTask {
  id: string;
  title: string;
  desc?: string;
  space?: TaskSpace;
  cat?: string;
  due?: string;
  prio?: number;
  status?: number;
  mins?: number;
  [key: string]: unknown;
}

export interface MydayLesson {
  id: string;
  subj: string;
  s: string;
  e: string;
  room?: string;
  teacher?: string;
  [key: string]: unknown;
}

export interface MydayEvent {
  id: string;
  title: string;
  type?: string;
  date: string;
  time?: string;
  endTime?: string;
  note?: string;
  [key: string]: unknown;
}

export interface MydayProfile {
  v: number;
  settings: {
    theme: "auto" | "light" | "dark" | string;
    morning: string;
    timezone: string;
    shift: number;
    notif: boolean;
    hwDelay: number;
    notifications: Record<string, boolean>;
    [key: string]: unknown;
  };
  uni: Record<string, unknown>;
  sched: {
    odd: Record<string, MydayLesson[]>;
    even: Record<string, MydayLesson[]>;
    work: Record<string, MydayLesson[]>;
    workDates: Record<string, MydayLesson[]>;
    fixed: Record<string, MydayLesson[]>;
    cycle: Record<string, Record<string, MydayLesson[]>>;
    dates: Record<string, Record<string, MydayLesson[]>>;
    [key: string]: unknown;
  };
  scheduleConfig: Record<string, unknown>;
  workConfig: Record<string, unknown>;
  tasks: MydayTask[];
  inbox: Array<Record<string, unknown>>;
  fired: Record<string, unknown>;
  done: unknown[];
  habits: Array<Record<string, unknown>>;
  subjects: Array<Record<string, unknown>>;
  hw: Array<Record<string, unknown>>;
  exc: Array<Record<string, unknown>>;
  events: MydayEvent[];
  [key: string]: unknown;
}

export interface CloudProfileSnapshot {
  data: MydayProfile;
  revision: number;
}

export function createEmptyProfile(): MydayProfile {
  return {
    v: 2,
    settings: {
      theme: "auto",
      morning: "07:30",
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Moscow",
      shift: 0,
      notif: true,
      hwDelay: 60,
      notifications: { study: true, work: true, personal: true, updates: true },
      dashboard: { workShift: true, habits: false, notes: false },
      dashboardOrder: ["workShift", "habits", "notes"],
    },
    uni: { name: "", url: "", login: "", notes: "", links: "", teachers: "" },
    sched: { odd: {}, even: {}, work: {}, workDates: {}, fixed: {}, cycle: {}, dates: {} },
    scheduleConfig: { studyMode: "alternating", cycleWeeks: 2, cycleAnchor: "", selectedDate: "" },
    workConfig: { mode: "weekly", pattern: ["work", "work", "off", "off"], anchorDate: "", start: "09:00", end: "18:00", title: "Рабочая смена", exceptions: {} },
    tasks: [], inbox: [], fired: {}, done: [], habits: [], subjects: [], hw: [], exc: [], events: [],
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

export function normalizeProfile(value: unknown): MydayProfile {
  const base = createEmptyProfile();
  const data = isRecord(value) ? value : {};
  const rawSettings = isRecord(data.settings) ? data.settings : {};
  const rawUni = isRecord(data.uni) ? data.uni : {};
  const rawSched = isRecord(data.sched) ? data.sched : {};
  const rawTasks = Array.isArray(data.tasks) ? data.tasks : [];
  const tasks = rawTasks.filter(isRecord).map((task) => ({
    ...task,
    id: String(task.id ?? ""),
    title: String(task.title ?? ""),
    space: (task.space || (task.cat === "Работа и проекты" ? "work" : task.cat === "Учёба" ? "study" : "personal")) as TaskSpace,
  })).filter((task) => task.id && task.title);

  return {
    ...base,
    ...data,
    settings: { ...base.settings, ...rawSettings, notifications: { ...base.settings.notifications, ...(isRecord(rawSettings.notifications) ? rawSettings.notifications : {}) }, dashboard: { ...(base.settings.dashboard as Record<string, unknown>), ...(isRecord(rawSettings.dashboard) ? rawSettings.dashboard : {}) }, dashboardOrder: Array.isArray(rawSettings.dashboardOrder) ? rawSettings.dashboardOrder.map(String) : base.settings.dashboardOrder },
    uni: { ...base.uni, ...rawUni },
    sched: {
      ...base.sched, ...rawSched,
      odd: isRecord(rawSched.odd) ? rawSched.odd as Record<string, MydayLesson[]> : {},
      even: isRecord(rawSched.even) ? rawSched.even as Record<string, MydayLesson[]> : {},
      work: isRecord(rawSched.work) ? rawSched.work as Record<string, MydayLesson[]> : {},
      workDates: isRecord(rawSched.workDates) ? rawSched.workDates as Record<string, MydayLesson[]> : {},
      fixed: isRecord(rawSched.fixed) ? rawSched.fixed as Record<string, MydayLesson[]> : {},
      cycle: isRecord(rawSched.cycle) ? rawSched.cycle as Record<string, Record<string, MydayLesson[]>> : {},
      dates: isRecord(rawSched.dates) ? rawSched.dates as Record<string, Record<string, MydayLesson[]>> : {},
    },
    scheduleConfig: { ...base.scheduleConfig, ...(isRecord(data.scheduleConfig) ? data.scheduleConfig : {}) },
    workConfig: { ...base.workConfig, ...(isRecord(data.workConfig) ? data.workConfig : {}) },
    tasks,
    inbox: Array.isArray(data.inbox) ? data.inbox as Array<Record<string, unknown>> : [],
    fired: isRecord(data.fired) ? data.fired : {},
    done: Array.isArray(data.done) ? data.done : [],
    habits: Array.isArray(data.habits) ? data.habits as Array<Record<string, unknown>> : [],
    subjects: Array.isArray(data.subjects) ? data.subjects as Array<Record<string, unknown>> : [],
    hw: Array.isArray(data.hw) ? data.hw as Array<Record<string, unknown>> : [],
    exc: Array.isArray(data.exc) ? data.exc as Array<Record<string, unknown>> : [],
    events: Array.isArray(data.events) ? data.events as MydayEvent[] : [],
  } as MydayProfile;
}

/** True when a local profile contains user-owned data worth preserving during first cloud sync. */
export function hasMeaningfulProfileData(profile: MydayProfile): boolean {
  const hasEntries = (value: unknown): boolean => {
    if (Array.isArray(value)) return value.length > 0;
    if (isRecord(value)) return Object.values(value).some(hasEntries);
    if (typeof value === "string") return value.trim().length > 0;
    if (typeof value === "number") return value !== 0;
    if (typeof value === "boolean") return value;
    return value !== undefined && value !== null;
  };
  const schedule = profile.sched;
  const settings = profile.settings;
  const scheduleConfig = profile.scheduleConfig;
  const workConfig = profile.workConfig;
  const defaultNotifications = { study: true, work: true, personal: true, updates: true };
  const notificationsChanged = Object.entries(defaultNotifications).some(([key, value]) =>
    settings.notifications[key] !== value);
  const defaultDashboard: Record<string, unknown> = { workShift: true, habits: false, notes: false };
  const dashboard: Record<string, unknown> = isRecord(settings.dashboard) ? settings.dashboard : defaultDashboard;
  const dashboardChanged =
    Object.keys(defaultDashboard).some((key) => dashboard[key] !== defaultDashboard[key]) ||
    Object.keys(dashboard).some((key) => !(key in defaultDashboard)) ||
    JSON.stringify(settings.dashboardOrder || ["workShift", "habits", "notes"]) !== JSON.stringify(["workShift", "habits", "notes"]);
  const knownSettingsChanged =
    settings.theme !== "auto" || settings.morning !== "07:30" ||
    settings.notif !== true || settings.hwDelay !== 60 || Number(settings.shift || 0) !== 0 ||
    notificationsChanged || hasEntries(settings.weekAnchor) || hasEntries(settings.weekAnchorType) ||
    dashboardChanged;
  const studyConfigChanged =
    String(scheduleConfig.studyMode || "alternating") !== "alternating" ||
    Number(scheduleConfig.cycleWeeks || 2) !== 2 ||
    hasEntries(scheduleConfig.cycleAnchor) || hasEntries(scheduleConfig.selectedDate);
  const workConfigChanged =
    String(workConfig.mode || "weekly") !== "weekly" ||
    JSON.stringify(workConfig.pattern || ["work", "work", "off", "off"]) !== JSON.stringify(["work", "work", "off", "off"]) ||
    hasEntries(workConfig.anchorDate) || hasEntries(workConfig.exceptions) ||
    String(workConfig.start || "09:00") !== "09:00" ||
    String(workConfig.end || "18:00") !== "18:00" ||
    String(workConfig.title || "Рабочая смена") !== "Рабочая смена";

  return profile.tasks.length > 0 || profile.hw.length > 0 || profile.subjects.length > 0 ||
    profile.events.length > 0 || profile.inbox.length > 0 || profile.habits.length > 0 ||
    profile.done.length > 0 || Object.keys(profile.fired).length > 0 || profile.exc.length > 0 ||
    Object.values(schedule).some(hasEntries) || hasEntries(profile.uni) ||
    knownSettingsChanged || studyConfigChanged || workConfigChanged;
}

function record(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function itemKey(item: unknown, path: string): string {
  if (!record(item)) return "";
  if (path === "exc" || path.endsWith(".exc")) {
    const date = String(item.date || "");
    const id = String(item.lid || item.id || "");
    return date && id ? date + ":" + id : "";
  }
  return item.id == null || item.id === "" ? "" : String(item.id);
}

/** Three-way merge: remote is latest, local contains our edits, base is last shared snapshot. */
export function mergeProfileChanges(remote: unknown, local: unknown, base: unknown): MydayProfile {
  const merge = (latest: unknown, incoming: unknown, previous: unknown, path: string): unknown => {
    if (JSON.stringify(incoming) === JSON.stringify(previous)) return latest;
    if (JSON.stringify(latest) === JSON.stringify(previous)) return incoming;

    if (Array.isArray(latest) && Array.isArray(incoming) && Array.isArray(previous)) {
      if (path === "inbox" || path.endsWith(".inbox")) {
        // Mirror the bot's inbox merge: deletions performed by the remote side
        // must stick when the local copy did not touch those notes, otherwise
        // deleted notes resurrect on every conflict-resolution merge.
        const baseKeys = new Set(previous.map((item) => itemKey(item, path)));
        const incomingKeys = new Set(incoming.map((item) => itemKey(item, path)));
        const latestKeys = new Set(latest.map((item) => itemKey(item, path)));
        const deletedKeys = new Set([...baseKeys].filter((key) => key && !incomingKeys.has(key)));
        const additions = incoming.filter((item) => {
          const key = itemKey(item, path);
          return !!key && !baseKeys.has(key) && !latestKeys.has(key);
        });
        const retained: unknown[] = [];
        const seen = new Set<string>();
        for (const item of latest) {
          const key = itemKey(item, path);
          if (key && (deletedKeys.has(key) || seen.has(key))) continue;
          if (key) seen.add(key);
          retained.push(item);
        }
        return [...additions, ...retained].slice(0, 300);
      }
      const all = [...latest, ...incoming, ...previous];
      if (!all.length || !all.every((item) => itemKey(item, path))) return incoming;
      const result = [...latest];
      const byKey = (items: unknown[]) => new Map(items.map((item) => [itemKey(item, path), item]));
      const baseMap = byKey(previous), incomingMap = byKey(incoming), latestMap = byKey(latest);
      for (const [key, baseItem] of baseMap) {
        if (incomingMap.has(key)) continue;
        const latestItem = latestMap.get(key);
        if (latestItem !== undefined && JSON.stringify(latestItem) === JSON.stringify(baseItem)) {
          const index = result.findIndex((item) => itemKey(item, path) === key);
          if (index >= 0) result.splice(index, 1);
        }
      }
      for (const item of incoming) {
        const key = itemKey(item, path), baseItem = baseMap.get(key), latestItem = latestMap.get(key);
        if (baseItem === undefined) {
          if (latestItem === undefined) result.push(item);
          continue;
        }
        if (latestItem === undefined) {
          if (JSON.stringify(item) !== JSON.stringify(baseItem)) result.push(item);
          continue;
        }
        const index = result.findIndex((entry) => itemKey(entry, path) === key);
        if (index >= 0) result[index] = merge(latestItem, item, baseItem, path + "[]");
      }
      return result;
    }

    if (record(latest) && record(incoming) && record(previous)) {
      const result: Record<string, unknown> = { ...latest };
      const keys = new Set([...Object.keys(latest), ...Object.keys(incoming), ...Object.keys(previous)]);
      for (const key of keys) {
        if (!(key in incoming)) {
          if (key in previous && JSON.stringify(latest[key]) === JSON.stringify(previous[key])) delete result[key];
          continue;
        }
        if (!(key in previous)) {
          if (!(key in latest)) result[key] = incoming[key];
          else if (JSON.stringify(latest[key]) !== JSON.stringify(incoming[key])) result[key] = incoming[key];
          continue;
        }
        result[key] = merge(latest[key], incoming[key], previous[key], path ? path + "." + key : key);
      }
      return result;
    }
    return incoming;
  };
  return normalizeProfile(merge(remote || {}, local || {}, base || {}, ""));
}
