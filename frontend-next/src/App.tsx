import HomeWeek from "./HomeWeek";
import SettingsBrowser from "./SettingsBrowser";
import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useIsPresent, useReducedMotion } from "motion/react";
import {
  CalendarDays, Check, CheckCircle2, ChevronLeft, ChevronRight, Circle,
  GraduationCap, House, Layers3, Plus, Search, Settings2, BriefcaseBusiness,
  Sun, Moon, Laptop, X, BookOpen, Cloud, RefreshCw, Trash2, StickyNote, Pencil, ChevronDown,
} from "lucide-react";
import { useProfile } from "./hooks/useProfile";
import { normalizeProfile } from "./types/profile";
import type { MydayEvent, MydayLesson, MydayTask } from "./types/profile";
import { addStudyLesson, addWorkShift, homeworkForReminders, removeStudyLesson, removeWorkShift, workForDate, type StudyWeekKey } from "./domain/schedule";
import { dayTimeline, isOvernight, type DayEntry } from "./domain/day";

import DueChoices from "./DueChoices";
import DateTimeField from "./DateTimeField";

const FeatureParity = lazy(() => import("./FeatureParity").catch(() => ({
  default: () => <section className="settings-card" role="alert">Не удалось загрузить инструменты.
    <button className="sync-retry" type="button" onClick={()=>window.location.reload()}>Перезагрузить MyDay</button>
  </section>,
})));

type TabId = "today" | "plan" | "tasks" | "study" | "more";
type TaskFilter = "all" | "open" | "done";
const tabs: Array<{ id: TabId; label: string; Icon: typeof House }> = [
  { id: "today", label: "Сегодня", Icon: House },
  { id: "plan", label: "План", Icon: CalendarDays },
  { id: "tasks", label: "Задачи", Icon: CheckCircle2 },
  { id: "study", label: "Учёба", Icon: GraduationCap },
  { id: "more", label: "Ещё", Icon: Layers3 },
];
const headings: Record<TabId, string> = {
  today: "Сегодня",
  plan: "Календарь",
  tasks: "Задачи",
  study: "Учёба",
  more: "Ещё",
};
const dayDateFormat = new Intl.DateTimeFormat("ru-RU", { weekday: "long", day: "numeric", month: "long" });
const fullDate = new Intl.DateTimeFormat("ru-RU", { year: "numeric", month: "long", day: "numeric" });
const pluralRu = new Intl.PluralRules("ru");
function scheduleCount(count:number, work:boolean) {
  const forms = work ? {one:"смена",few:"смены",many:"смен"} : {one:"занятие",few:"занятия",many:"занятий"};
  const rule=pluralRu.select(count);
  return count+" "+(rule==="one"?forms.one:rule==="few"?forms.few:forms.many);
}
const durationText = (n:number) => [n>=60?Math.floor(n/60)+" ч":"",n%60?n%60+" мин":""].filter(Boolean).join(" ");
const clockValue = (s?:string) => {
  if (!s || !/^([01]?\d|2[0-3]):[0-5]\d$/.test(s)) return Infinity;
  const [h,m]=s.split(":").map(Number);return h*60+m;
};
const timelineIcons = { study: GraduationCap, work: BriefcaseBusiness, event: CalendarDays };
const pad = (n: number) => String(n).padStart(2, "0");
const dateKey = (date: Date) => date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
const todayKey = () => dateKey(new Date());
const plusDays = (date: Date, count: number) => { const next = new Date(date); next.setDate(next.getDate() + count); return next; };
const formatDate = (key: string) => key ? new Date(key + "T12:00:00").toLocaleDateString("ru-RU", { day: "numeric", month: "short" }) : "";
const uid = () => globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2, 11);
const weekStart = (date: Date) => { const d = new Date(date); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return dateKey(d); };
const isoWeek = (date: Date) => {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = d.getUTCDay() || 7; d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
};
const dueLabel = (key?: string) => {
  if (!key) return "Без срока";
  if (key === todayKey()) return "Сегодня";
  if (key === dateKey(plusDays(new Date(), 1))) return "Завтра";
  return formatDate(key);
};

function resolvedStudyWeekForModal(profile: ReturnType<typeof useProfile>["profile"], date: string): StudyWeekKey {
  return String(profile.scheduleConfig.studyMode || "alternating") === "fixed" ? "fixed" : currentWeekType(profile, new Date(date + "T12:00:00"));
}

function currentWeekType(profile: ReturnType<typeof useProfile>["profile"], date: Date): "odd" | "even" {
  const anchor = String(profile.settings.weekAnchor || weekStart(new Date()));
  const base = String(profile.settings.weekAnchorType || (((isoWeek(new Date()) + Number(profile.settings.shift || 0)) % 2) === 1 ? "odd" : "even"));
  const [ay, am, ad] = anchor.split("-").map(Number);
  const [by, bm, bd] = weekStart(date).split("-").map(Number);
  const weeks = Math.floor((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 604800000);
  return ((base === "odd" ? 0 : 1) + weeks % 2 + 2) % 2 === 0 ? "odd" : "even";
}

function lessonsForDate(profile: ReturnType<typeof useProfile>["profile"], date: Date, weekOverride?: StudyWeekKey) {
  const key = dateKey(date), day = date.getDay(), sched = profile.sched, mode = String(profile.scheduleConfig.studyMode || "alternating");
  let base: Array<Record<string, unknown>> = [];
  if (mode === "fixed" || weekOverride === "fixed") base = [...(sched.fixed[day] || [])];
  else if (mode === "cycle") {
    const anchor = String(profile.scheduleConfig.cycleAnchor || profile.settings.weekAnchor || weekStart(date));
    const a = new Date(anchor + "T12:00:00"), b = new Date(weekStart(date) + "T12:00:00");
    const weeks = Math.floor((b.getTime() - a.getTime()) / 604800000);
    const length = Math.max(2, Math.min(4, Number(profile.scheduleConfig.cycleWeeks) || 2));
    const index = ((weeks % length) + length) % length;
    base = [...((sched.cycle[index] as Record<string, typeof sched.odd[number]>)?.[day] || [])];
  } else if (mode === "dates") base = [...((sched.dates[key] as Record<string, typeof sched.odd[number]>)?.[day] || [])];
  else if (mode === "hybrid") base = [...(sched.fixed[day] || []), ...(sched[weekOverride === "odd" || weekOverride === "even" ? weekOverride : currentWeekType(profile, date)][day] || [])];
  else base = [...(sched[weekOverride === "odd" || weekOverride === "even" ? weekOverride : currentWeekType(profile, date)][day] || [])];
  const changes = profile.exc.filter((entry) => entry.date === key);
  const changed = base.map((lesson) => {
    const change = changes.find((item) => item.lid === lesson.id);
    return change ? (change.type === "cancel" ? null : { ...lesson, ...(change.o as object), changed: true }) : lesson;
  }).filter(Boolean) as Array<Record<string, unknown>>;
  changes.filter((item) => item.type === "add").forEach((item) => changed.push({ id: item.id, ...(item.o as object), changed: true }));
  const unique = new Map<string, Record<string, unknown>>();
  changed.forEach((lesson) => {
    const key = [lesson.subj, lesson.s, lesson.e, lesson.room, lesson.teacher].map((x) => String(x || "").trim().toLowerCase()).join("|");
    if (!unique.has(key)) unique.set(key, lesson);
  });
  return [...unique.values()].sort((a, b) => String(a.s || "").localeCompare(String(b.s || "")));
}

function TaskCard({ task, onToggle, onDelete, onEdit }: { task: MydayTask; onToggle: () => void; onDelete?: () => void; onEdit?: () => void }) {
  const present = useIsPresent();
  const completed = task.status === 2;
  const late = !!task.due && task.due < todayKey() && !completed;
  const subtasks = Array.isArray(task.subs) ? task.subs as Array<{ t?: string; d?: boolean }> : [];
  const completedSubtasks = subtasks.filter((item) => Boolean(item.d)).length;
  return (
    <motion.article inert={!present} aria-hidden={!present} layout initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }} className={`task-card ${completed ? "completed" : ""}`}>
      <button type="button" className={`task-check ${completed ? "checked" : ""}`} onClick={onToggle} aria-label={completed ? "Вернуть задачу в работу" : "Отметить выполненной"} aria-pressed={completed}>
        {completed ? <Check size={16} /> : <Circle size={19} />}
      </button>
      <div className="task-copy">
        <div className="task-title">{task.title}</div>{task.desc && <div className="task-description">{task.desc}</div>}
        <div className="task-meta">
          <span className={late ? "late" : ""}>{dueLabel(task.due)}</span>
          <span className="meta-dot" />
          <span>{task.space === "study" ? "Учёба" : task.space === "work" ? "Работа" : task.cat || "Личное"}</span>
          {task.prio === 2 && <span className="priority">Важно</span>}{Number(task.mins || 0) > 0 && <span>{Number(task.mins)} мин</span>}{subtasks.length > 0 && <span>Подзадачи {completedSubtasks}/{subtasks.length}</span>}
        </div>
      </div>
      {onEdit && <button type="button" className="quiet-icon delete-task" aria-label="Изменить задачу" onClick={onEdit}><Pencil size={15} /></button>}{onDelete && <button type="button" className="quiet-icon delete-task" aria-label="Удалить задачу" onClick={onDelete}><Trash2 size={16} /></button>}
    </motion.article>
  );
}

type Completion = {
  id: string;
  previousStatus: number;
  completedOn: string;
  next?: MydayTask;
};

const modalFocusable = 'button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], summary';

function useModalFocus(headingId: string | null) {
  const lastControl = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    if (!headingId) return;
    const dialog = document.getElementById(headingId)?.closest<HTMLElement>('[role="dialog"]');
    if (!dialog) return;
    const opener = lastControl.current;
    const initialField = dialog.querySelector<HTMLElement>("[data-initial-focus]");
    initialField?.focus({ preventScroll: true });

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        dialog?.querySelector<HTMLButtonElement>("[data-close-modal]")?.click();
      }
      if (event.key !== "Tab" || !dialog) return;
      const focusable = [...dialog.querySelectorAll<HTMLElement>(modalFocusable)].filter((element) => element.getClientRects().length);
      const first = focusable[0];
      const last = focusable.at(-1);
      const active = document.activeElement;
      if (!dialog.contains(active) || (event.shiftKey ? active === first : active === last)) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      queueMicrotask(() => opener?.focus({ preventScroll: true }));
    };
  }, [headingId]);
  return (event: { target: EventTarget }) => {
    if (headingId || !(event.target instanceof Element)) return;
    const control = event.target.closest<HTMLElement>("button, input, select, textarea, a[href]");
    if (control && !control.closest('[role="dialog"]')) lastControl.current = control;
  };
}

function App() {
  const reduceMotion = useReducedMotion();
  const { profile, updateProfile, syncState, syncMessage, retrySync } = useProfile();
  const [activeTab, setActiveTab] = useState<TabId>("today");
  const [homeSelection, setHomeSelection] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [today, setToday] = useState(() => new Date());
  const [completion, setCompletion] = useState<Completion | null>(null);
  useEffect(() => {
    if (!completion) return;
    const timeout = window.setTimeout(() => setCompletion(null), 8000);
    return () => window.clearTimeout(timeout);
  }, [completion]);
  const [taskFeedback, setTaskFeedback] = useState("");
  const feedbackTimer = useRef<number | undefined>(undefined);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDue, setTaskDue] = useState(todayKey());
  const [taskCategory, setTaskCategory] = useState("Личные дела");
  const [taskSpace, setTaskSpace] = useState<"personal" | "study" | "work">("personal");
  const [taskPriority, setTaskPriority] = useState(1);
  const [taskRepeat, setTaskRepeat] = useState("");
  const [taskMinutes, setTaskMinutes] = useState(0);
  const [taskSubtasks, setTaskSubtasks] = useState<Array<{ id: string; t: string; d: boolean; data?: Record<string, unknown> }>>([]);
  const [newTaskSubtask, setNewTaskSubtask] = useState("");
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [taskSpaceFilter, setTaskSpaceFilter] = useState<"all" | "personal" | "study" | "work">("all");
  const [taskCategoryFilter, setTaskCategoryFilter] = useState("all");
  const [deadline,setDeadline] = useState<"today"|"late"|"none"|"">("");
  const [priorityMode, setPriorityMode] = useState(false);
  const [filter, setFilter] = useState<TaskFilter>("open");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [selectedDate, setSelectedDate] = useState(todayKey());
  const [scheduleSpace, setScheduleSpace] = useState<"study" | "work">("study");
  const [selectedScheduleDate, setSelectedScheduleDate] = useState(todayKey());
  const [scheduleWeek, setScheduleWeek] = useState<"auto" | StudyWeekKey>("auto");
  const [showScheduleForm, setShowScheduleForm] = useState(false);
  const [showEventForm, setShowEventForm] = useState(false);
  const [eventTitle, setEventTitle] = useState("");
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [eventTime, setEventTime] = useState("12:00");
  const [eventEndTime, setEventEndTime] = useState("");
  const [eventType, setEventType] = useState("Событие");
  const [eventNote, setEventNote] = useState("");
  const [showSubjectForm, setShowSubjectForm] = useState(false);
  const [subjectName, setSubjectName] = useState("");
  const [editingSubjectId, setEditingSubjectId] = useState<string | null>(null);
  const [subjectClosed, setSubjectClosed] = useState(false);
  const [showHomeworkForm, setShowHomeworkForm] = useState(false);
  const [homeworkTitle, setHomeworkTitle] = useState("");
  const [homeworkDescription, setHomeworkDescription] = useState("");
  const [homeworkStatus, setHomeworkStatus] = useState(0);
  const [editingHomeworkId, setEditingHomeworkId] = useState<string | null>(null);
  const [homeworkDue, setHomeworkDue] = useState(todayKey());
  const [homeworkSubject, setHomeworkSubject] = useState("");
  const [scheduleTitle, setScheduleTitle] = useState("");
  const [scheduleStart, setScheduleStart] = useState("09:00");
  const [scheduleEnd, setScheduleEnd] = useState("10:30");
  const [scheduleRoom, setScheduleRoom] = useState("");
  const [scheduleTeacher, setScheduleTeacher] = useState("");
  const [repeatWeekly, setRepeatWeekly] = useState(false);
  const [scheduleException, setScheduleException] = useState<"none" | "edit" | "add">("none");
  const [exceptionLessonId, setExceptionLessonId] = useState<string | null>(null);
  const [calendarMonth, setCalendarMonth] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const [notificationPermission, setNotificationPermission] = useState(() => typeof Notification === "undefined" ? "unsupported" : Notification.permission);
  const modalHeading = showScheduleForm ? "schedule-modal-title" : showSubjectForm ? "subject-modal-title"
    : showHomeworkForm ? "homework-modal-title" : showEventForm ? "event-modal-title"
      : showTaskForm ? "task-modal-title" : searchOpen ? "search-modal-title" : null;
  const rememberModalOpener = useModalFocus(modalHeading);
  const theme = String(profile.settings.theme || "auto");
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab, settingsOpen]);
  const day = dateKey(today);
  const tomorrow = dateKey(plusDays(today, 1));
  useEffect(() => {
    const refresh = () => setToday(new Date());
    const timer = window.setInterval(refresh, 15_000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.clearTimeout(feedbackTimer.current);
    };
  }, []);
  useEffect(() => {
    const webApp = window.Telegram?.WebApp;
    const telegram = webApp?.initData ? webApp : undefined;
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme = () => {
      const telegramScheme = telegram?.colorScheme;
      const resolved = theme === "auto" ? (telegramScheme || (systemTheme.matches ? "dark" : "light")) : theme;
      document.documentElement.dataset.theme = resolved;
      const color = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
      document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute("content", color);
      telegram?.setHeaderColor?.(color);
      telegram?.setBackgroundColor?.(color);
      telegram?.setBottomBarColor?.(color);
    };
    applyTheme();
    telegram?.onEvent?.("themeChanged", applyTheme);
    systemTheme.addEventListener("change", applyTheme);
    return () => {
      telegram?.offEvent?.("themeChanged", applyTheme);
      systemTheme.removeEventListener("change", applyTheme);
    };
  }, [theme]);
  useEffect(() => {
    if (typeof Notification === "undefined" || Notification.permission !== "granted" || profile.settings.notif === false) return;
    const deliver = (key: string, title: string, body: string) => {
      if (!body.trim() || profile.fired[key]) return;
      updateProfile((current) => ({ ...current, fired: { ...current.fired, [key]: Date.now() } }));
      const options: NotificationOptions = { body, tag: "myday-" + key };
      const fallback = () => { try { new Notification(title, options); } catch { /* browser may block foreground notifications */ } };
      if ("serviceWorker" in navigator) {
        void navigator.serviceWorker.getRegistration().then((registration) => {
          if (registration) return registration.showNotification(title, options);
          fallback();
          return undefined;
        }).catch(fallback);
      } else fallback();
    };
    const checkReminders = () => {
      const now = new Date();
      const day = dateKey(now);
      const clock = pad(now.getHours()) + ":" + pad(now.getMinutes());
      const preferences = profile.settings.notifications || {};
      const allowed = (space: "study" | "work" | "personal") => preferences[space] !== false;
      const openTasks = profile.tasks.filter((task) => task.status !== 2);
      const openHomework = homeworkForReminders(profile);
      const dueToday = [
        ...openTasks.filter((task) => task.due && task.due <= day && allowed(task.space === "study" ? "study" : task.space === "work" ? "work" : "personal")).map((task) => task.title),
        ...openHomework.filter((item) => item.due && String(item.due) <= day && allowed("study")).map((item) => String(item.title || "Учебное задание")),
      ];
      const dueTomorrowKey = dateKey(plusDays(now, 1));
      const dueTomorrow = [
        ...openTasks.filter((task) => task.due === dueTomorrowKey && allowed(task.space === "study" ? "study" : task.space === "work" ? "work" : "personal")).map((task) => task.title),
        ...openHomework.filter((item) => item.due === dueTomorrowKey && allowed("study")).map((item) => String(item.title || "Учебное задание")),
      ];
      const lessons = allowed("study") ? lessonsForDate(profile, now) : [];
      const shifts = allowed("work") ? workForDate(profile, day).filter((shift) => shift.s && shift.e) : [];
      if (clock >= String(profile.settings.morning || "07:30")) {
        const parts = [
          ...(lessons.length ? [lessons.map((lesson) => String(lesson.s) + " · " + String(lesson.subj)).join("\n")] : []),
          ...(shifts.length ? ["Работа: " + shifts.map((shift) => String(shift.s) + "–" + String(shift.e)).join(", ")] : []),
          ...(dueToday.length ? ["Задачи: " + dueToday.slice(0, 5).join(", ")] : []),
        ];
        deliver(day + "m", "План на сегодня", parts.join("\n"));
      }
      if (clock >= "15:00" && dueToday.length) deliver(day + "q", "Срок сегодня", dueToday.slice(0, 5).join("\n"));
      if (clock >= "18:00" && dueTomorrow.length) deliver(day + "r", "Срок завтра", dueTomorrow.slice(0, 5).join("\n"));
      if (lessons.length) {
        const lastEnd = String(lessons[lessons.length - 1].e || "");
        const match = /^(\d{1,2}):(\d{2})$/.exec(lastEnd);
        if (match) {
          const end = new Date(now);
          end.setHours(Number(match[1]), Number(match[2]) + Math.max(0, Number(profile.settings.hwDelay ?? 60)), 0, 0);
          if (now >= end) deliver(day + "h", "Занятия закончились", "Запиши домашнее задание, пока всё ещё свежо в памяти.");
        }
      }
    };
    checkReminders();
    const timer = window.setInterval(checkReminders, 30_000);
    return () => window.clearInterval(timer);
  }, [profile, updateProfile, notificationPermission]);

  const tasks = profile.tasks;
  const openTasks = tasks.filter((task) => task.status !== 2);
  const dashboard = profile.settings.dashboard as Record<string, boolean>;
  const dashboardOrder = Array.isArray(profile.settings.dashboardOrder) ? profile.settings.dashboardOrder : ["workShift", "habits", "notes"];
  const workEntry = (shift: MydayLesson, carriedOver = false): DayEntry => ({
    id: `work-${shift.id}-${carriedOver ? "yesterday" : day}`,
    kind: "work",
    title: shift.subj || "Рабочая смена",
    label: "Работа",
    detail: [shift.room, shift.teacher].filter(Boolean).join(" · "),
    start: shift.s,
    end: shift.e,
    carriedOver,
  });
  const homeDay = homeSelection || day;
  const homeDate = homeSelection ? new Date(homeDay+"T12:00:00") : today;
  const isToday = homeDay===day;
  const pickDate = (key:string)=>setHomeSelection(key===day?"":key);
  const homeTitle = isToday?"Сегодня":homeDay===tomorrow?"Завтра":homeDay===dateKey(plusDays(today,-1))?"Вчера":formatDate(homeDay);
  const entriesFor = (date: Date, key: string): DayEntry[] => [
    ...lessonsForDate(profile, date).map((lesson, index): DayEntry => ({
      id: `study-${String(lesson.id || index)}`,
      kind: "study",
      title: String(lesson.subj || "Занятие"),
      label: "Занятие",
      detail: [lesson.room, lesson.teacher].filter(Boolean).join(" · "),
      start: String(lesson.s || ""),
      end: String(lesson.e || ""),
    })),
    ...profile.events.filter((event) => event.date === key).map((event): DayEntry => ({
      id: `event-${event.id}`,
      kind: "event",
      title: event.title,
      label: event.type || "Событие",
      detail: event.note,
      start: event.time,
      end: event.endTime,
    })),
    ...(dashboard.workShift === false ? [] : [
      ...workForDate(profile, key).map((shift) => workEntry(shift)),
      ...workForDate(profile, dateKey(plusDays(date, -1))).map((shift) => workEntry(shift, true)).filter(isOvernight),
    ]),
  ];
  const timeline = activeTab === "today" ? dayTimeline(entriesFor(homeDate,homeDay),today)
    .map(item=>isToday?item:{...item,status:undefined}) : [];
  const rolling = profile.settings.rollingWeek === true;
  const offset = (homeDate.getDay() - (rolling ? today.getDay() : 1) + 7) % 7;
  const weekDays = activeTab === "today" ? Array.from({length:7},(_,i)=>{
    const date=plusDays(homeDate,i-offset), key=dateKey(date);
    const count=(key===homeDay?timeline.length:entriesFor(date,key).length) + openTasks.filter(t=>t.due===key).length + profile.hw.filter(h=>h.due===key && Number(h.status)!==2).length;
    return {date,key,label:dayDateFormat.format(date),count};
  }) : [];
  const homeHomework=profile.hw.map((item,i)=>({item,id:String(item.id||i)})).filter(({item})=>item.due===homeDay);
  const nextBlock=timeline.find(t=>t.status);
  const untilNext=clockValue(nextBlock?.start)-today.getHours()*60-today.getMinutes();
  const overdueTasks = openTasks.filter((task) => isToday && profile.settings.homeOverdue !== false && task.due && task.due < day)
    .sort((a, b) => String(a.due).localeCompare(String(b.due)));
  const todayTasks = openTasks.filter((task) => task.due === homeDay);
  const completedToday = tasks.filter(task => task.due === homeDay && task.status === 2).length;
  const totalToday = todayTasks.length + completedToday;
  const upcomingTasks = openTasks.filter((task) => isToday && profile.settings.homeUpcoming !== false && task.due && task.due > day)
    .sort((a, b) => String(a.due).localeCompare(String(b.due))).slice(0, 3);
  const resetFilters=()=>{
    setTaskSpaceFilter("all");setTaskCategoryFilter("all");setDeadline("");setPriorityMode(false);
  };
  const filtered=deadline!=="" || priorityMode || taskSpaceFilter!=="all" || taskCategoryFilter!=="all";
  const visibleTasks = tasks.filter((task) =>
    (!deadline || (deadline==="today"?task.due===day:deadline==="late"?task.status!==2 && task.due && task.due<day:!task.due)) &&
    (filter === "all" || (filter === "done" ? task.status === 2 : task.status !== 2)) &&
    (taskSpaceFilter === "all" || (task.space || "personal") === taskSpaceFilter) &&
    (taskCategoryFilter === "all" || String(task.cat || "Личные дела") === taskCategoryFilter)
  ).sort((a, b) => {
    if (a.status !== b.status) return Number(a.status === 2) - Number(b.status === 2);
    if (priorityMode && a.prio !== b.prio) return Number(b.prio || 0) - Number(a.prio || 0);
    return String(a.due || "9999").localeCompare(String(b.due || "9999"));
  });
  const estimated=visibleTasks.reduce((sum,t)=>sum+(t.status!==2 && Number(t.mins)>0?Number(t.mins):0),0);
  const matchingSearch = searchText.trim() ? [
    ...tasks.filter((task) => (task.title + " " + (task.desc || "")).toLocaleLowerCase("ru").includes(searchText.toLocaleLowerCase("ru"))).map((task) => ({ kind: "task" as const, title: task.title, detail: dueLabel(task.due), date: String(task.due || todayKey()), id: "task-" + task.id })),
    ...profile.hw.filter((item) => (String(item.title || "") + " " + String(item.desc || "")).toLocaleLowerCase("ru").includes(searchText.toLocaleLowerCase("ru"))).map((item) => ({ kind: "homework" as const, title: String(item.title || "Учебное задание"), detail: dueLabel(String(item.due || "")), date: String(item.due || todayKey()), id: "homework-" + String(item.id || profile.hw.indexOf(item)) })),
    ...profile.events.filter((event) => (event.title + " " + (event.note || "")).toLocaleLowerCase("ru").includes(searchText.toLocaleLowerCase("ru"))).map((event) => ({ kind: "event" as const, title: event.title, detail: dueLabel(event.date), date: event.date, id: "event-" + event.id })),
  ] : [];
  const saveTask = () => {
    const title = taskTitle.trim();
    if (!title) return;
    const fields = {
      title, desc: taskDescription.trim(), due: taskDue, prio: taskPriority, space: taskSpace,
      cat: taskCategory, repeat: taskRepeat, mins: taskMinutes,
      subs: taskSubtasks.map(({ t, d, data }) => ({ ...data, t, d })),
    };
    if (editingTaskId) {
      updateProfile((current) => ({ ...current, tasks: current.tasks.map((task) => task.id === editingTaskId ? { ...task, ...fields } : task) }));
    } else {
      const task: MydayTask = { id: uid(), ...fields, status: 0 };
      updateProfile((current) => ({ ...current, tasks: [task, ...current.tasks] }));
    }
    setShowTaskForm(false);
    setEditingTaskId(null);
    setTaskFeedback(editingTaskId ? "Изменения сохранены" : "Задача добавлена");
    window.clearTimeout(feedbackTimer.current);
    feedbackTimer.current = window.setTimeout(() => setTaskFeedback(""), 3500);
  };
  const addTaskSubtask = () => {
    const title = newTaskSubtask.trim();
    if (!title) return;
    setTaskSubtasks((items) => [...items, { id: uid(), t: title, d: false }]);
    setNewTaskSubtask("");
  };
  const toggleTaskSubtask = (id: string) => setTaskSubtasks((items) => items.map((item) => item.id === id ? { ...item, d: !item.d } : item));
  const deleteTaskSubtask = (id: string) => setTaskSubtasks((items) => items.filter((item) => item.id !== id));

  const openTaskComposer = () => {
    setEditingTaskId(null);
    setTaskTitle("");
    setTaskDescription("");
    setTaskDue(activeTab==="today"?homeDay:todayKey());
    setTaskPriority(1);
    setTaskRepeat("");
    setTaskMinutes(0);
    setTaskSubtasks([]);
    setNewTaskSubtask("");
    setTaskSpace("personal");
    setTaskCategory("Личные дела");
    setShowTaskForm(true);
  };

  const openTaskEditor = (task: MydayTask) => {
    setEditingTaskId(task.id);
    setTaskTitle(task.title);
    setTaskDescription(String(task.desc || ""));
    setTaskDue(String(task.due || ""));
    setTaskPriority(Number(task.prio || 0));
    setTaskRepeat(String(task.repeat || ""));
    setTaskMinutes(Number(task.mins || 0));
    setTaskSubtasks((Array.isArray(task.subs) ? task.subs : []).map((value, index) => {
      const item = value && typeof value === "object" ? value as Record<string, unknown> : {};
      return { id: String(item.id || index), t: String(item.t || item.title || ""), d: Boolean(item.d ?? item.done), data: item };
    }).filter((item) => item.t.trim()));
    setNewTaskSubtask("");
    setTaskSpace(task.space || "personal");
    setTaskCategory(String(task.cat || (task.space === "study" ? "Учёба" : task.space === "work" ? "Работа и проекты" : "Личные дела")));
    setShowTaskForm(true);
  };
  const toggleTask = (id: string, undo?: Completion) => updateProfile((current) => {
    const target = current.tasks.find((task) => task.id === id);
    if (!target || (undo && (target.status !== 2 || target.doneAt !== undo.completedOn))) return current;
    if (target.status === 2) {
      const index = target.doneAt ? current.done.lastIndexOf(target.doneAt) : -1;
      const done = current.done.slice();
      if (index >= 0) done.splice(index, 1);
      const generated = undo?.next;
      const restored = current.tasks.filter(task =>
        !generated || task.id !== generated.id || JSON.stringify(task) !== JSON.stringify(generated)
      );
      setCompletion(null);
      return {
        ...current,
        tasks: restored.map(task => task.id === id ? { ...task, status: undo?.previousStatus ?? 0, doneAt: "" } : task),
        done,
      };
    }
    const completedOn = todayKey();
    const completed = { ...target, status: 2, doneAt: completedOn };
    const action: Completion = { id, previousStatus: target.status ?? 0, completedOn };
    const repeat = String(target.repeat || "");
    let nextTasks = current.tasks.map((task) => task.id === id ? completed : task);
    if (repeat === "d" || repeat === "w" || repeat === "m") {
      const nextDate = new Date(String(target.due || todayKey()) + "T12:00:00");
      if (repeat === "d") nextDate.setDate(nextDate.getDate() + 1);
      if (repeat === "w") nextDate.setDate(nextDate.getDate() + 7);
      if (repeat === "m") nextDate.setMonth(nextDate.getMonth() + 1);
      action.next = { ...target, id: uid(), status: 0, doneAt: "", due: dateKey(nextDate), subs: Array.isArray(target.subs) ? target.subs.map((value) => ({ ...(value as Record<string, unknown>), d: false })) : [] };
      nextTasks = [...nextTasks, action.next];
    }
    setCompletion(action);
    return { ...current, tasks: nextTasks, done: [...current.done, completedOn] };
  });
  const deleteTask = (id: string) => updateProfile((current) => ({ ...current, tasks: current.tasks.filter((task) => task.id !== id) }));
  const toggleHomework = (id: string) => updateProfile((current) => ({ ...current, hw: current.hw.map((item, index) => String(item.id || index) === id ? { ...item, status: Number(item.status || 0) === 2 ? 0 : 2 } : item) }));
  const saveEvent = () => {
    const title = eventTitle.trim();
    if (!title) return;
    const values = { title, date: selectedDate, time: eventTime, ...(eventEndTime ? { endTime: eventEndTime } : {}), type: eventType, note: eventNote.trim() };
    updateProfile((current) => ({
      ...current,
      events: editingEventId
        ? current.events.map((event) => event.id === editingEventId ? { ...event, ...values } : event)
        : [...current.events, { id: uid(), ...values }],
    }));
    setEventTitle(""); setEventTime("12:00"); setEventEndTime(""); setEventType("Событие"); setEventNote(""); setEditingEventId(null); setShowEventForm(false);
  };
  const showCalendarDate = (key: string) => {
    setSelectedDate(key);
    const date = new Date(key + "T12:00:00");
    if (!Number.isNaN(date.getTime())) setCalendarMonth(new Date(date.getFullYear(), date.getMonth(), 1));
  };

  const openEventComposer = () => {
    setEditingEventId(null);
    setEventTitle("");
    setEventTime("12:00");
    setEventEndTime("");
    setEventType("Событие");
    setEventNote("");
    setShowEventForm(true);
  };

  const openEventEditor = (event: MydayEvent) => {
    setEditingEventId(event.id);
    setSelectedDate(event.date);
    setEventTitle(event.title);
    setEventTime(String(event.time || "12:00"));
    setEventEndTime(String(event.endTime || ""));
    setEventType(String(event.type || "Событие"));
    setEventNote(String(event.note || ""));
    setShowEventForm(true);
  };
  const deleteEvent = (id: string) => updateProfile((current) => ({ ...current, events: current.events.filter((event) => event.id !== id) }));
  const saveSubject = () => {
    const name = subjectName.trim();
    if (!name) return;
    updateProfile((current) => ({
      ...current,
      subjects: editingSubjectId
        ? current.subjects.map((subject) => String(subject.id) === editingSubjectId ? { ...subject, name, closed: subjectClosed } : subject)
        : [...current.subjects, { id: uid(), name, closed: subjectClosed }],
    }));
    setSubjectName(""); setSubjectClosed(false); setEditingSubjectId(null); setShowSubjectForm(false);
  };
  const openSubjectEditor = (subject: Record<string, unknown>) => {
    setEditingSubjectId(String(subject.id || ""));
    setSubjectName(String(subject.name || ""));
    setSubjectClosed(Boolean(subject.closed));
    setShowSubjectForm(true);
  };
  const deleteSubject = (id: string) => {
    updateProfile((current) => ({
      ...current,
      subjects: current.subjects.filter((subject) => String(subject.id) !== id),
      hw: current.hw.map((item) => String(item.subj || "") === id ? { ...item, subj: "" } : item),
    }));
  };
  const saveHomework = () => {
    const title = homeworkTitle.trim();
    if (!title) return;
    updateProfile((current) => ({
      ...current,
      hw: editingHomeworkId
        ? current.hw.map((item, index) => String(item.id || index) === editingHomeworkId ? { ...item, subj: homeworkSubject, title, desc: homeworkDescription.trim(), due: homeworkDue, status: homeworkStatus } : item)
        : [...current.hw, { id: uid(), subj: homeworkSubject, title, desc: homeworkDescription.trim(), due: homeworkDue, status: homeworkStatus }],
    }));
    setHomeworkTitle(""); setHomeworkDescription(""); setHomeworkDue(todayKey()); setHomeworkSubject(""); setHomeworkStatus(0); setEditingHomeworkId(null); setShowHomeworkForm(false);
  };
  const openHomeworkEditor = (item: Record<string, unknown>, index: number) => {
    setEditingHomeworkId(String(item.id || index));
    setHomeworkTitle(String(item.title || ""));
    setHomeworkDescription(String(item.desc || ""));
    setHomeworkDue(String(item.due || ""));
    setHomeworkSubject(String(item.subj || ""));
    setHomeworkStatus(Number(item.status || 0));
    setShowHomeworkForm(true);
  };
  const deleteHomework = (id: string) => updateProfile((current) => ({ ...current, hw: current.hw.filter((item, index) => String(item.id || index) !== id) }));
  const openScheduleForm = () => {
    setScheduleException("none");
    setExceptionLessonId(null);
    setScheduleTitle("");
    setScheduleStart("09:00");
    setScheduleEnd("10:30");
    setScheduleRoom("");
    setScheduleTeacher("");
    setRepeatWeekly(false);
    setShowScheduleForm(true);
  };
  const closeScheduleForm = () => {
    setShowScheduleForm(false);
    setScheduleException("none");
    setExceptionLessonId(null);
  };
  const saveScheduleEntry = () => {
    const title = scheduleTitle.trim();
    if (!title || scheduleEnd <= scheduleStart) return;
    const entry: MydayLesson = { id: uid(), subj: title, s: scheduleStart, e: scheduleEnd, room: scheduleRoom.trim(), teacher: scheduleTeacher.trim() };
    updateProfile((current) => {
      if (scheduleSpace === "study" && scheduleException !== "none") {
        const target = scheduleException === "add" ? (exceptionLessonId || entry.id) : exceptionLessonId;
        const exception = scheduleException === "add"
          ? { date: selectedScheduleDate, id: target, type: "add", o: { subj: entry.subj, s: entry.s, e: entry.e, room: entry.room, teacher: entry.teacher } }
          : { date: selectedScheduleDate, lid: target, type: "mod", o: { subj: entry.subj, s: entry.s, e: entry.e, room: entry.room, teacher: entry.teacher } };
        return { ...current, exc: [...current.exc.filter((item) => !(item.date === selectedScheduleDate && (item.lid === target || item.id === target))), exception] };
      }
      return scheduleSpace === "work"
        ? addWorkShift(current, selectedScheduleDate, entry, repeatWeekly)
        : addStudyLesson(current, selectedScheduleDate, scheduleWeek === "auto"
          ? (String(current.scheduleConfig.studyMode || "alternating") === "fixed" ? "fixed" : currentWeekType(current, new Date(selectedScheduleDate + "T12:00:00")))
          : scheduleWeek, entry);
    });
    setScheduleException("none");
    setExceptionLessonId(null);
    setShowScheduleForm(false);
  };
  const openLessonException = (lesson: MydayLesson) => {
    setScheduleSpace("study");
    const isOneDayExtra = profile.exc.some((item) => item.date === selectedScheduleDate && item.type === "add" && item.id === lesson.id);
    setScheduleException(isOneDayExtra ? "add" : "edit");
    setExceptionLessonId(lesson.id);
    setScheduleTitle(lesson.subj);
    setScheduleStart(lesson.s);
    setScheduleEnd(lesson.e);
    setScheduleRoom(lesson.room || "");
    setScheduleTeacher(lesson.teacher || "");
    setRepeatWeekly(false);
    setShowScheduleForm(true);
  };
  const addOneDayLesson = () => {
    setScheduleSpace("study");
    setScheduleException("add");
    setExceptionLessonId(null);
    setScheduleTitle("");
    setScheduleStart("09:00");
    setScheduleEnd("10:30");
    setScheduleRoom("");
    setScheduleTeacher("");
    setShowScheduleForm(true);
  };
  const cancelLessonForDate = (lesson: MydayLesson) => updateProfile((current) => ({
    ...current,
    exc: current.exc.some((item) => item.date === selectedScheduleDate && item.type === "add" && item.id === lesson.id)
      ? current.exc.filter((item) => !(item.date === selectedScheduleDate && item.type === "add" && item.id === lesson.id))
      : [...current.exc.filter((item) => !(item.date === selectedScheduleDate && item.lid === lesson.id)), { date: selectedScheduleDate, lid: lesson.id, type: "cancel", o: { subj: lesson.subj, s: lesson.s, e: lesson.e, room: lesson.room, teacher: lesson.teacher } }],
  }));
  const restoreLessonForDate = (lesson: MydayLesson) => updateProfile((current) => ({
    ...current,
    exc: current.exc.filter((item) => !(item.date === selectedScheduleDate && item.lid === lesson.id)),
  }));
  const removeScheduleEntry = (id: string) => {
    updateProfile((current) => {
      if (scheduleSpace === "study" && current.exc.some((item) => item.date === selectedScheduleDate && item.type === "add" && item.id === id)) {
        return { ...current, exc: current.exc.filter((item) => !(item.date === selectedScheduleDate && item.type === "add" && item.id === id)) };
      }
      if (scheduleSpace === "study") {
        const mode = String(current.scheduleConfig.studyMode || "alternating");
        const weekday = new Date(selectedScheduleDate + "T12:00:00").getDay();
        const isHybridFixedLesson = mode === "hybrid" && (current.sched.fixed[weekday] || []).some((lesson) => lesson.id === id);
        const week: StudyWeekKey = isHybridFixedLesson || mode === "fixed"
          ? "fixed"
          : scheduleWeek === "auto" ? currentWeekType(current, new Date(selectedScheduleDate + "T12:00:00")) : scheduleWeek;
        return removeStudyLesson(current, selectedScheduleDate, week, id);
      }
      const isDated = (current.sched.workDates[selectedScheduleDate] || []).some((shift) => shift.id === id);
      return removeWorkShift(current, selectedScheduleDate, id, !isDated);
    });
  };
  const setAppTheme = (next: string) => {
    updateProfile((current) => ({ ...current, settings: { ...current.settings, theme: next } }));
  };
  const setStudySetting = (key: string, value: unknown) => {
    if (key === "studyMode") setScheduleWeek("auto");
    updateProfile((current) => ({ ...current, scheduleConfig: { ...current.scheduleConfig, [key]: value } }));
  };
  const setProfileSetting = (key: string, value: unknown) => updateProfile((current) => ({
    ...current, settings: { ...current.settings, [key]: value },
  }));
  const setNotificationSetting = (key: string, value: boolean) => updateProfile((current) => ({
    ...current, settings: { ...current.settings, notifications: { ...current.settings.notifications, [key]: value } },
  }));
  const requestNotifications = async () => {
    if (typeof Notification === "undefined") { setNotificationPermission("unsupported"); return; }
    if (!window.isSecureContext) { setNotificationPermission("unsupported"); return; }
    try { setNotificationPermission(await Notification.requestPermission()); }
    catch { setNotificationPermission("denied"); }
  };
  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(profile, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "myday-backup-" + todayKey() + ".json";
    document.body.appendChild(link); link.click(); link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const importBackup = async (file?: File) => {
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) { window.alert("Файл больше 4 МБ. Выбери резервную копию поменьше."); return; }
    try {
      const parsed: unknown = JSON.parse(await file.text());
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) || !Array.isArray((parsed as Record<string, unknown>).tasks) || !Array.isArray((parsed as Record<string, unknown>).hw)) {
        throw new Error("Файл не похож на резервную копию MYDAY.");
      }
      if (!window.confirm("Заменить текущий профиль данными из резервной копии? Текущие данные сначала сохрани отдельно.")) return;
      updateProfile(() => normalizeProfile(parsed));
      window.alert("Резервная копия импортирована. Синхронизация началась.");
    } catch (error) {
      window.alert(error instanceof Error ? error.message : "Не удалось прочитать резервную копию.");
    }
  };
  const monthDays = useMemo(() => {
    const first = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1);
    const offset = (first.getDay() + 6) % 7;
    const count = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0).getDate();
    return [...Array(offset).fill(null), ...Array.from({ length: count }, (_, i) => dateKey(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), i + 1)))];
  }, [calendarMonth]);
  const selectedTasks = tasks.filter((task) => task.due === selectedDate);
  const selectedHomework = profile.hw.filter((item) => item.due === selectedDate);
  const selectedEvents = profile.events.filter((event) => event.date === selectedDate);
  const selectedLessons = lessonsForDate(profile, new Date(selectedDate + "T12:00:00"));
  const selectedWorkShifts = workForDate(profile, selectedDate);
  const calendarEntries: Array<{ key: string; title: string; caption: string; Icon: typeof House; kind: string; start?:string; task?:MydayTask; event?: MydayEvent }> = [
    ...selectedEvents.map((event) => ({ key: `event-${event.id}`, title: event.title, caption: [event.type || "Событие", event.time].filter(Boolean).join(" · "), Icon: CalendarDays, kind: "event", event, start:event.time })),
    ...selectedLessons.map((lesson, index) => ({ key: `lesson-${lesson.id || index}`, title: String(lesson.subj || "Занятие"), start:String(lesson.s||""), caption: `Пара · ${lesson.s}–${lesson.e}`, Icon: GraduationCap, kind: "study" })),
    ...selectedWorkShifts.map((shift, index) => ({ key: `work-${shift.id || index}`, title: String(shift.subj || "Смена"), start:String(shift.s||""), caption: `Работа · ${shift.s}–${shift.e}`, Icon: BriefcaseBusiness, kind: "work" })),
    ...selectedTasks.map((task) => ({ key: `task-${task.id}`, title: task.title, caption: task.status === 2 ? "Задача · выполнена" : "Задача", Icon: CheckCircle2, kind: "task", task })),
    ...selectedHomework.map((item, index) => ({ key: `homework-${item.id || index}`, title: String(item.title || "Учебное задание"), caption: Number(item.status || 0) === 2 ? "Домашнее задание · выполнено" : "Домашнее задание", Icon: BookOpen, kind: "study" })),
  ];

  const renderTaskList = (items: MydayTask[], canDelete = false) => (
    <div className="task-list"><AnimatePresence>{items.map((task) => (
      <TaskCard key={task.id} task={task} onToggle={() => toggleTask(task.id)} onDelete={canDelete ? () => deleteTask(task.id) : undefined} onEdit={() => openTaskEditor(task)} />
    ))}</AnimatePresence></div>
  );
  const renderToday = () => (
    <div className="screen-stack today-screen">
      <HomeWeek days={weekDays} selected={homeDay} today={day} onPick={pickDate}
        shift={step=>pickDate(dateKey(plusDays(homeDate,step)))}
        weekLabel={["alternating","hybrid"].includes(String(profile.scheduleConfig.studyMode || "alternating"))
          ? (currentWeekType(profile,homeDate)==="odd"?"Нижняя":"Верхняя")+" неделя" : String(homeDate.getFullYear())}/>
      <section className="section-block" aria-labelledby="today-timeline">
        <div className="section-heading">
          <h2 id="today-timeline">Расписание</h2>
          <button className="text-action" onClick={() => {
            showCalendarDate(homeDay);
            setActiveTab("plan");
          }}>Календарь <ChevronRight size={15} aria-hidden="true" /></button>
        </div>
        {timeline.length ? <ol className="day-timeline">
          {timeline.map(({ id, kind, title, label, detail, start, end, status, carriedOver }) => {
            const Icon = timelineIcons[kind];
            return <li className="timeline-item" key={id} id={status?"active-block":undefined} tabIndex={status?-1:undefined} data-kind={kind} data-status={status} aria-current={status === "current" ? "time" : undefined}>
              <div className="timeline-clock">
                {start ? <time>{start}</time> : <span>Весь день</span>}
                {end && <time className="timeline-end">{end}</time>}
              </div>
              <div className="timeline-card">
                <span className="timeline-icon"><Icon size={17} aria-hidden="true" /></span>
                <div className="timeline-copy">
                  <div className="timeline-caption"><span>{carriedOver ? "Работа · с вечера" : label}</span>
                    {status && <span className="timeline-status">{status === "current" ? "Сейчас" : "Далее"}</span>}
                  </div>
                  <strong>{title}</strong>
                  {detail && <span className="timeline-detail">{detail}</span>}
                </div>
              </div>
            </li>;
          })}
        </ol> : <div className="quiet-empty"><CalendarDays size={20} aria-hidden="true" /><strong>{isToday?"Сегодня без событий":"В этот день нет событий"}</strong></div>}
      </section>
      <section className="section-block" aria-labelledby="today-tasks">
        <div className="section-heading"><h2 id="today-tasks">{isToday?"Задачи на сегодня":"Задачи на день"}</h2><button className="text-action" onClick={() => {resetFilters();setFilter("all");setActiveTab("tasks");}}>Все задачи <ChevronRight size={15} aria-hidden="true" /></button></div>
        {overdueTasks.length > 0 && <div className="section-block"><h3 className="overdue-heading">Просрочено</h3>{renderTaskList(overdueTasks)}</div>}
        {todayTasks.length > 0 && renderTaskList(todayTasks)}
        {!overdueTasks.length && !todayTasks.length && <div className="quiet-empty"><CheckCircle2 size={20} aria-hidden="true" /><strong>{completedToday?"Все задачи выполнены":isToday?"Срочных задач нет":"Задач на эту дату нет"}</strong></div>}
        {upcomingTasks.length > 0 && <div className="section-block upcoming-tasks"><h3>Дальше</h3>{renderTaskList(upcomingTasks)}</div>}
      </section>
      {homeHomework.length>0 && <section className="section-block">
        <div className="section-heading"><h2>Домашние задания</h2><span>{homeHomework.filter(h=>Number(h.item.status)===2).length} из {homeHomework.length}</span></div>
        <div className="task-list">{homeHomework.map(({item,id})=>{
          const done=Number(item.status)===2;
          return <div key={id} className="task-card"><button className={done?"task-check checked":"task-check"} onClick={()=>toggleHomework(id)} aria-pressed={done} aria-label={"Домашнее задание · "+String(item.title)}>{done?<Check/>:<Circle/>}</button>
            <div className="task-copy"><strong className="task-title">{String(item.title||"Задание")}</strong><div className="task-meta">{String(profile.subjects.find(x=>x.id===item.subj)?.name||"Учёба")}</div></div></div>;
        })}</div>
      </section>}
      {isToday && dashboard.habits !== false && profile.habits.length > 0 && (
        <section className="section-block" style={{ order: 20 + dashboardOrder.indexOf("habits") }} aria-labelledby="today-habits">
          <div className="section-heading"><h2 id="today-habits">Привычки</h2></div>
          <div className="task-list">{profile.habits.slice(0, 3).map((habit, index) => {
            const log = (habit.log && typeof habit.log === "object" ? habit.log : {}) as Record<string, unknown>;
            const checked = Boolean(log[day]);
            const name = String(habit.name || "Привычка");
            const toggle = () => updateProfile((current) => ({
              ...current,
              habits: current.habits.map((item, itemIndex) => {
                if (habit.id ? item.id !== habit.id : itemIndex !== index) return item;
                const nextLog = { ...((item.log && typeof item.log === "object" ? item.log : {}) as Record<string, unknown>) };
                if (nextLog[day]) delete nextLog[day];
                else nextLog[day] = true;
                return { ...item, log: nextLog };
              }),
            }));
            return <div className="task-card" key={String(habit.id || index)}>
              <button type="button" className={checked ? "task-check checked" : "task-check"} aria-label={`${checked ? "Снять отметку" : "Отметить привычку"}: ${name}`} aria-pressed={checked} onClick={toggle}>{checked ? <Check size={16} /> : <Circle size={19} />}</button>
              <div className="task-copy"><div className="task-title">{name}</div><div className="task-meta">{Object.values(log).filter(Boolean).length} отметок</div></div>
            </div>;
          })}</div>
        </section>
      )}
      {isToday && dashboard.notes !== false && profile.inbox.length > 0 && (
        <section className="section-block" style={{ order: 20 + dashboardOrder.indexOf("notes") }} aria-labelledby="today-notes">
          <div className="section-heading"><h2 id="today-notes">Быстрые заметки</h2></div>
          <div className="task-list">{profile.inbox.slice(0, 3).map((item, index) => (
            <div className="event-row" key={String(item.id || index)}><StickyNote size={16} aria-hidden="true" /><div><strong>{String(item.text || "Заметка")}</strong><span>{String(item.date || item.d || "")}</span></div></div>
          ))}</div>
        </section>
      )}
    </div>
  );

  const renderTasks = () => (
    <div className="screen-stack tasks-screen">
      <div className="filter-row" role="group" aria-label="Фильтр задач">
        {(["open", "all", "done"] as TaskFilter[]).map((value) => <button key={value} className={filter === value ? "selected" : ""} aria-pressed={filter === value} onClick={() => {setFilter(value);if(value==="done" && deadline==="late")setDeadline("");}}>{value === "open" ? "Активные" : value === "all" ? "Все" : "Готово"}</button>)}
      </div>
      <details className="disclosure" id="task-filters">
        <summary><span>Дополнительные фильтры</span>{(taskSpaceFilter !== "all" || taskCategoryFilter !== "all" || priorityMode) && <span className="filter-applied">Активны</span>}<ChevronDown size={16} aria-hidden="true" /></summary>
        <div className="disclosure-content">
          <div className="filter-row" role="group" aria-label="Пространство задач">
            {([{id:"all",label:"Все"},{id:"personal",label:"Личное"},{id:"study",label:"Учёба"},{id:"work",label:"Работа"}] as const).map((item) => <button key={item.id} className={taskSpaceFilter === item.id ? "selected" : ""} aria-pressed={taskSpaceFilter === item.id} onClick={() => setTaskSpaceFilter(item.id)}>{item.label}</button>)}
          </div>
          <div className="form-grid"><select className="text-field" aria-label="Категория задач" value={taskCategoryFilter} onChange={(event) => setTaskCategoryFilter(event.target.value)}><option value="all">Все категории</option>{[...new Set(tasks.map((task) => String(task.cat || "Личные дела")))].map((category) => <option key={category} value={category}>{category}</option>)}</select><button className={priorityMode ? "sync-retry active" : "sync-retry"} aria-pressed={priorityMode} onClick={() => setPriorityMode((value) => !value)}>Сначала важные</button></div>
        </div>
      </details>
      <div className="task-overview">
        <div className="deadline-picks" role="group" aria-label="Срок задачи">
        {([["today","Сегодня"],["late","Просрочено"],["none","Без срока"]] as const).map(([id,label])=>
          (id!=="late" || filter!=="done") && <button key={id} type="button" aria-pressed={deadline===id} onClick={()=>setDeadline(deadline===id?"":id)}>{label}</button>)}
        </div>
        {(filtered || estimated>0) && <div className="task-stats"><span>Задач · {visibleTasks.length}{estimated>0?" · "+durationText(estimated)+" по оценкам":""}</span>
          {filtered && <button className="text-action" onClick={resetFilters}>Сбросить фильтры</button>}</div>}
      </div>
      {visibleTasks.length ? renderTaskList(visibleTasks, true) : <div className="empty-panel"><div className="empty-symbol"><CheckCircle2 size={23} aria-hidden="true" /></div><h3>{filtered?"Нет совпадений":filter === "done" ? "Пока нет выполненных задач" : "Нет активных задач"}</h3><button className="primary-button" onClick={openTaskComposer}><Plus size={17} aria-hidden="true" /> Добавить задачу</button></div>}
    </div>
  );

  const renderCalendar = () => (
    <div className="screen-stack plan-screen">
      <section className="calendar-card">
        <div className="calendar-head"><button className="quiet-icon" aria-label="Предыдущий месяц" onClick={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1))}><ChevronLeft size={19} /></button><strong>{calendarMonth.toLocaleDateString("ru-RU", { month: "long", year: "numeric" })}</strong><button className="quiet-icon" aria-label="Следующий месяц" onClick={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1))}><ChevronRight size={19} /></button></div>
        <div className="calendar-grid">{["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((day) => <span className="calendar-weekday" key={day}>{day}</span>)}
          {monthDays.map((key, index) => {
            if (!key) return <span key={"blank-" + index} />;
            const count = tasks.filter((task) => task.due === key && task.status !== 2).length + profile.hw.filter((item) => item.due === key && item.status !== 2).length + profile.events.filter((event) => event.date === key).length + lessonsForDate(profile, new Date(key + "T12:00:00")).length + workForDate(profile, key).length;
            return <button key={key} className={`calendar-day ${key === selectedDate ? "selected" : ""} ${key === todayKey() ? "today" : ""}`} aria-label={fullDate.format(new Date(key + "T12:00:00")) + (count ? `, записей: ${count}` : "")} aria-current={key === day ? "date" : undefined} aria-pressed={key === selectedDate} onClick={() => setSelectedDate(key)}><span>{Number(key.slice(-2))}</span>{count > 0 && <i aria-hidden="true" />}</button>;
          })}
        </div>
      </section>
      <section className="section-block plan-agenda" aria-labelledby="plan-agenda-title">
        <div className="section-heading">
          <div className="date-nav"><button aria-label="Предыдущий день" onClick={()=>showCalendarDate(dateKey(plusDays(new Date(selectedDate+"T12:00:00"),-1)))}><ChevronLeft size={18}/></button>
          <h2 id="plan-agenda-title">{selectedDate === day ? "Сегодня" : formatDate(selectedDate)}</h2>
          <button aria-label="Следующий день" onClick={()=>showCalendarDate(dateKey(plusDays(new Date(selectedDate+"T12:00:00"),1)))}><ChevronRight size={18}/></button></div>
          {(selectedDate !== day || !monthDays.includes(day)) && <button className="text-action" onClick={() => showCalendarDate(day)}>К сегодня <ChevronRight size={15} aria-hidden="true" /></button>}
        </div>
        {calendarEntries.length ? <div className="event-list">{calendarEntries.sort((a,b)=>clockValue(a.start)-clockValue(b.start)).map(({ key, title, caption, Icon, kind, event, task }) => (
          <article className="event-row agenda-row" data-kind={kind} key={key}>
            <span className="agenda-icon"><Icon size={18} aria-hidden="true" /></span>
            <div className="agenda-copy"><strong>{title}</strong><span>{caption}</span></div>
            {task && <button className={task.status===2?"task-check checked":"task-check"} onClick={()=>toggleTask(task.id)} aria-pressed={task.status===2} aria-label={"Выполнение задачи · "+task.title}>{task.status===2?<Check/>:<Circle/>}</button>}
            {event && <>
              <button className="quiet-icon schedule-delete" aria-label={"Изменить событие " + title} onClick={() => openEventEditor(event)}><Pencil size={15} aria-hidden="true" /></button>
              <button className="quiet-icon schedule-delete" aria-label={"Удалить событие " + title} onClick={() => deleteEvent(event.id)}><Trash2 size={15} aria-hidden="true" /></button>
            </>}
          </article>
        ))}</div> : <div className="quiet-empty"><CalendarDays size={20} aria-hidden="true" /><strong>На эту дату записей нет</strong></div>}
      </section>
    </div>
  );

  const renderStudy = () => {
    const selectedDateObject = new Date(selectedScheduleDate + "T12:00:00");
    const autoWeek = currentWeekType(profile, selectedDateObject);
    const resolvedWeek: StudyWeekKey = scheduleWeek === "auto"
      ? (String(profile.scheduleConfig.studyMode || "alternating") === "fixed" ? "fixed" : autoWeek)
      : scheduleWeek;
    const weekStartDate = new Date(weekStart(selectedDateObject) + "T12:00:00");
    const weekDates = Array.from({ length: 7 }, (_, index) => dateKey(plusDays(weekStartDate, index)));
    const scheduleItems = scheduleSpace === "work"
      ? workForDate(profile, selectedScheduleDate)
      : lessonsForDate(profile, selectedDateObject, resolvedWeek);
    const blocks=scheduleItems.map(item=>{
      const start=clockValue(String(item.s)), end=clockValue(String(item.e));
      return [start, scheduleSpace==="work" && end<start ? end+1440 : end];
    }).filter(([a,b])=>Number.isFinite(b)&&a<b).sort((a,b)=>a[0]-b[0]);
    let busyUntil=0, minutes=0, longestBreak=0;
    for(const [a,b] of blocks){
      if(busyUntil) longestBreak=Math.max(longestBreak,a-busyUntil);
      minutes+=Math.max(0,b-Math.max(a,busyUntil)); busyUntil=Math.max(b,busyUntil);
    }
    const changeWeek=(step:number)=>{setSelectedScheduleDate(step?dateKey(plusDays(selectedDateObject,step)):day);setScheduleWeek("auto");};
    const cancelledLessons = scheduleSpace === "study" ? profile.exc.filter((entry) => entry.date === selectedScheduleDate && entry.type === "cancel").map((entry) => ({ ...entry, lid: String(entry.lid || ""), details: entry.o && typeof entry.o === "object" ? entry.o as Record<string, unknown> : {} })) : [];
    const subjects = profile.subjects;
    return <div className="screen-stack study-screen" data-space={scheduleSpace}>
      <div className="schedule-space-switch" role="group" aria-label="Раздел расписания">
        <button className={scheduleSpace === "study" ? "active" : ""} aria-pressed={scheduleSpace === "study"} onClick={() => setScheduleSpace("study")}><GraduationCap size={15} /> Учёба</button>
        <button className={scheduleSpace === "work" ? "active" : ""} aria-pressed={scheduleSpace === "work"} onClick={() => setScheduleSpace("work")}><BriefcaseBusiness size={15} /> Работа</button>
      </div>
      {scheduleSpace === "study" ? (
        <section className="study-banner"><BookOpen size={22} /><div><strong>{String(profile.scheduleConfig.studyMode || "alternating") === "cycle" ? "Циклическое расписание" : String(profile.scheduleConfig.studyMode || "alternating") === "dates" ? "Расписание по датам" : resolvedWeek === "fixed" ? "Постоянное расписание" : resolvedWeek === "odd" ? "Нижняя · нечётная неделя" : "Верхняя · чётная неделя"}</strong><span>{scheduleWeek === "auto" ? "По настройкам расписания" : "Выбрано вручную"}</span></div></section>
      ) : (
        <section className="study-banner"><BriefcaseBusiness size={22} /><div><strong>Рабочее расписание</strong><span>Новые смены по умолчанию разовые, без еженедельного повтора</span></div></section>
      )}
      <div className="date-nav study-nav">
        <button aria-label="Неделя назад" onClick={()=>changeWeek(-7)}><ChevronLeft size={18}/></button>
        <button aria-label="Вернуть текущую неделю" onClick={()=>changeWeek(0)}>{weekDates.includes(day)?"Текущая неделя":"К текущей неделе"}</button>
        <button aria-label="Неделя вперёд" onClick={()=>changeWeek(7)}><ChevronRight size={18}/></button>
      </div>
      <div className="schedule-day-strip">{weekDates.map((key) => {
        const date = new Date(key + "T12:00:00");
        const active = key === selectedScheduleDate;
        const dayNames = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
        const count = scheduleSpace === "work" ? workForDate(profile, key).length : lessonsForDate(profile, date, scheduleWeek === "auto" ? undefined : scheduleWeek).length;
        return <button key={key} className={active ? "schedule-day active" : "schedule-day"} aria-pressed={active} aria-description={fullDate.format(date)} onClick={() => setSelectedScheduleDate(key)}><span>{dayNames[date.getDay()]}</span><strong>{date.getDate()}</strong><i className={count ? "has-items" : ""} /></button>;
      })}</div>
      {scheduleSpace === "study" && !["fixed", "cycle", "dates"].includes(String(profile.scheduleConfig.studyMode || "alternating")) && <div className="filter-row week-filter" role="group" aria-label="Вариант расписания">
        {[{ id: "auto", label: "Авто" }, { id: "odd", label: "Нижняя" }, { id: "even", label: "Верхняя" }, { id: "fixed", label: "Постоянное" }].map((option) => <button key={option.id} className={scheduleWeek === option.id ? "selected" : ""} onClick={() => setScheduleWeek(option.id as typeof scheduleWeek)}>{option.label}</button>)}
      </div>}
      <section className="section-block">
        <div className="section-heading"><div><h2>{new Intl.DateTimeFormat("ru-RU", { weekday: "long", day: "numeric", month: "long" }).format(selectedDateObject)}</h2><p>{scheduleItems.length ? scheduleCount(scheduleItems.length,scheduleSpace==="work") : "Пока нет записей"}</p></div><div className="calendar-actions">{scheduleSpace === "study" && <button className="text-action" onClick={addOneDayLesson}><Plus size={14} /> На эту дату</button>}<button className="text-action" onClick={openScheduleForm}><Plus size={15} /> Добавить</button></div></div>
        {minutes>0 && <div className="time-insight"><strong>Занято · {durationText(minutes)}</strong>{longestBreak>0 && <span>Перерыв до {durationText(longestBreak)}</span>}</div>}
        {scheduleItems.length ? <div className="schedule-entry-list">{scheduleItems.map((item) => <div className="schedule-entry" key={String(item.id)}><div className="schedule-entry-time"><strong>{String(item.s)}</strong><span>{String(item.e)}</span></div><div className="schedule-entry-copy"><strong>{String(item.subj)}</strong><span>{String(item.room || (scheduleSpace === "work" ? "Рабочая смена" : "Аудитория не указана"))}{item.teacher ? " · " + String(item.teacher) : ""}{Boolean(item.changed) ? " · Изменено на эту дату" : ""}</span></div>{scheduleSpace === "study" && <button className="quiet-icon" type="button" aria-label={"Изменить пару только на " + selectedScheduleDate} onClick={() => openLessonException(item as MydayLesson)}><Settings2 size={15} /></button>}{scheduleSpace === "study" && <button className="quiet-icon" type="button" aria-label={"Отменить пару только на " + selectedScheduleDate} onClick={() => cancelLessonForDate(item as MydayLesson)}><X size={15} /></button>}{scheduleSpace === "study" && Boolean(item.changed) && <button className="quiet-icon" type="button" aria-label={"Вернуть пару как в расписании"} onClick={() => restoreLessonForDate(item as MydayLesson)}><RefreshCw size={14} /></button>}<button className="quiet-icon schedule-delete" aria-label="Удалить запись" onClick={() => removeScheduleEntry(String(item.id))}><Trash2 size={15} /></button></div>)}</div> : <div className="quiet-empty"><CalendarDays size={18} /><div><strong>{scheduleSpace === "work" ? "Смен на эту дату нет" : "Пар на этот день нет"}</strong><span>{scheduleSpace === "work" ? "Добавь разовую смену или настрой еженедельный график." : "Добавь занятие. Оно сохранится в нужном типе недели."}</span></div></div>}
        {cancelledLessons.length > 0 && <div className="cancelled-lessons"><div className="section-heading"><div><h3>Отменённые на эту дату</h3><p>Основное расписание не изменено</p></div></div>{cancelledLessons.map((entry) => <div className="event-row" key={String(entry.lid)}><CalendarDays size={16} /><div><strong>{String(entry.details.subj || "Пара")}</strong><span>{String(entry.details.s || "")}–{String(entry.details.e || "")}</span></div><button className="text-action" type="button" onClick={() => updateProfile((current) => ({ ...current, exc: current.exc.filter((item) => !(item.date === selectedScheduleDate && item.lid === entry.lid)) }))}>Вернуть</button></div>)}</div>}
      </section>
      {scheduleSpace === "study" && <section className="section-block"><div className="section-heading"><div><h2>Предметы</h2><p>{subjects.length ? subjects.length + " в учебном профиле" : "Учебный список"}</p></div><button className="text-action" aria-label="Добавить предмет" onClick={() => { setEditingSubjectId(null); setSubjectName(""); setSubjectClosed(false); setShowSubjectForm(true); }}><Plus size={14} /> Добавить</button></div>
        {subjects.length ? <div className="subject-list">{subjects.map((subject, index) => <div className="subject-row" key={String(subject.id || index)}><span className="subject-dot">{String(subject.name || "П").slice(0, 1)}</span><div className="task-copy"><strong>{String(subject.name || "Предмет")}</strong><span className="task-meta">{subject.closed ? "Зачёт получен" : "В работе"}</span></div><button className="quiet-icon schedule-delete" aria-label={"Изменить предмет " + String(subject.name || "Предмет")} onClick={() => openSubjectEditor(subject)}><Pencil size={14} /></button><button className="quiet-icon schedule-delete" aria-label={"Удалить предмет " + String(subject.name || "Предмет")} onClick={() => deleteSubject(String(subject.id || ""))}><Trash2 size={14} /></button></div>)}</div> : <div className="quiet-empty"><GraduationCap size={18} /><div><strong>Предметы ещё не добавлены</strong><span>Список предметов из старой версии сохранится в профиле.</span></div></div>}
      </section>}
      {scheduleSpace === "study" && <section className="section-block"><div className="section-heading"><div><h2>Учебные задачи</h2><p>Курсовые, лабораторные и подготовка</p></div><button className="text-action" onClick={() => { setTaskSpace("study"); setTaskCategory("Учёба"); setShowTaskForm(true); }}>Добавить <Plus size={15} /></button></div>
        {tasks.filter((task) => task.space === "study" && task.status !== 2).length ? <div className="task-list">{tasks.filter((task) => task.space === "study" && task.status !== 2).map((task) => <TaskCard key={task.id} task={task} onToggle={() => toggleTask(task.id)} onDelete={() => deleteTask(task.id)} />)}</div> : <div className="quiet-empty"><CheckCircle2 size={18} /><div><strong>Учебных задач нет</strong><span>Добавь работу или подготовку к занятию.</span></div></div>}
      </section>}
      {scheduleSpace === "study" && <section className="section-block"><div className="section-heading"><div><h2>Домашние задания</h2><p>{profile.hw.length} в учебном профиле</p></div><button className="text-action" aria-label="Добавить домашнее задание" onClick={() => { setEditingHomeworkId(null); setHomeworkTitle(""); setHomeworkDescription(""); setHomeworkDue(todayKey()); setHomeworkSubject(String(subjects[0]?.id || "")); setHomeworkStatus(0); setShowHomeworkForm(true); }}><Plus size={14} /> Добавить</button></div>
        {profile.hw.length ? <div className="task-list">{profile.hw.map((item, index) => { const id = String(item.id || index); const done = Number(item.status || 0) === 2; const subject = String(subjects.find((entry) => entry.id === item.subj)?.name || "Предмет"); return <article className={done ? "task-card completed" : "task-card"} key={id}><button type="button" className={done ? "task-check checked" : "task-check"} aria-label={done ? "Вернуть задание в работу" : "Отметить задание выполненным"} onClick={() => toggleHomework(id)}>{done ? <Check size={16} /> : <Circle size={19} />}</button><div className="task-copy"><div className="task-title">{subject}: {String(item.title || "Задание")}</div><div className="task-meta"><span>{dueLabel(String(item.due || ""))}</span><span className="meta-dot" /><span>{done ? "Выполнено" : "В работе"}</span></div></div><button className="quiet-icon schedule-delete" aria-label={"Изменить домашнее задание " + String(item.title || "Задание")} onClick={() => openHomeworkEditor(item, index)}><Pencil size={14} /></button><button className="quiet-icon schedule-delete" aria-label={"Удалить домашнее задание " + String(item.title || "Задание")} onClick={() => deleteHomework(id)}><Trash2 size={14} /></button></article>; })}</div> : <div className="quiet-empty"><BookOpen size={18} /><div><strong>Домашних заданий пока нет</strong><span>Старые задания из профиля сохраняются и будут доступны здесь.</span></div></div>}
      </section>}
    </div>;
  };

  const renderSettings = () => (
    <SettingsBrowser hints={{
      home:rolling?"Ближайшие 7 дней":"Неделя с понедельника",
      study:({fixed:"Постоянное",dates:"По датам",cycle:"Цикл",hybrid:"Смешанное"} as Record<string,string>)[String(profile.scheduleConfig.studyMode)] || "Верхняя и нижняя недели",
      alerts:profile.settings.notif?"Утренний план · "+profile.settings.morning:"Выключены",
      data:"Синхронизация и копии",
    }} theme={<section className="settings-card">
        <div className="section-heading"><div><h2>Оформление</h2></div></div>
        <div className="theme-options">
          {[{ id: "light", label: "Светлая", Icon: Sun }, { id: "dark", label: "Тёмная", Icon: Moon }, { id: "auto", label: "Системная", Icon: Laptop }].map(({ id, label, Icon }) => <button key={id} className={theme === id ? "theme-option active" : "theme-option"} onClick={() => setAppTheme(id)}><Icon size={17} /><span>{label}</span></button>)}
        </div>
      </section>} panels={{
      home:<section className="settings-card">
        <label className="settings-toggle"><span><strong>Ближайшие 7 дней</strong><small>Начинать неделю с сегодняшнего дня вместо понедельника</small></span><input id="rolling-week" type="checkbox" checked={rolling} onChange={e=>setProfileSetting("rollingWeek",e.target.checked)}/></label>
        {([["homeOverdue","Просроченные задачи"],["homeUpcoming","Блок «Дальше»"],["homeDots","Точки занятости"]] as const).map(([field,label])=>
          <label key={field} className="settings-toggle"><span><strong>{label}</strong></span><input type="checkbox" checked={profile.settings[field]!==false} onChange={e=>setProfileSetting(field,e.target.checked)}/></label>)}
        {([["workShift","Рабочие смены"],["habits","Привычки"],["notes","Быстрые заметки"]] as const).map(([field,label])=>
          <label key={field} className="settings-toggle"><span><strong>{label}</strong></span><input type="checkbox" checked={dashboard[field]!==false} onChange={e=>setProfileSetting("dashboard",{...dashboard,[field]:e.target.checked})}/></label>)}
        <p className="settings-footnote">Точки показывают, сколько дел в плане. Три точки означают три дела или больше. </p>
        <button type="button" className="text-action" onClick={()=>updateProfile(current=>({...current,settings:{...current.settings,
          rollingWeek:false,homeOverdue:true,homeUpcoming:true,homeDots:true,
          dashboard:{...(current.settings.dashboard as Record<string,boolean>),workShift:true,habits:true,notes:true}
        }}))}>Вернуть стандартный вид главной</button>
      </section>,
      study:<section className="settings-card">
        <label className="field-label" htmlFor="study-mode">Режим расписания</label>
        <select id="study-mode" className="text-field" value={String(profile.scheduleConfig.studyMode || "alternating")} onChange={(event) => setStudySetting("studyMode", event.target.value)}>
          <option value="alternating">Нижняя / верхняя недели</option><option value="fixed">Постоянное</option><option value="cycle">Цикл на несколько недель</option><option value="dates">По конкретным датам</option><option value="hybrid">Постоянное + недели</option>
        </select>
        <div className="form-grid">
          <div><label className="field-label" htmlFor="week-anchor">Опорная неделя</label><DateTimeField id="week-anchor" type="date" value={String(profile.settings.weekAnchor || weekStart(new Date()))} onChange={(event) => setProfileSetting("weekAnchor", event.target.value ? weekStart(new Date(event.target.value + "T12:00:00")) : "")} /></div>
          <div><label className="field-label" htmlFor="week-anchor-type">Тип недели</label><select id="week-anchor-type" className="text-field" value={String(profile.settings.weekAnchorType || "odd")} onChange={(event) => setProfileSetting("weekAnchorType", event.target.value)}><option value="odd">Нижняя · нечётная</option><option value="even">Верхняя · чётная</option></select></div>
        </div>
        {String(profile.scheduleConfig.studyMode || "alternating") === "cycle" && <div className="form-grid"><div><label className="field-label" htmlFor="cycle-weeks">Длина цикла</label><select id="cycle-weeks" className="text-field" value={Number(profile.scheduleConfig.cycleWeeks || 2)} onChange={(event) => setStudySetting("cycleWeeks", Number(event.target.value))}><option value={2}>2 недели</option><option value={3}>3 недели</option><option value={4}>4 недели</option></select></div><div><label className="field-label" htmlFor="cycle-anchor">Начало цикла</label><DateTimeField id="cycle-anchor" type="date" value={String(profile.scheduleConfig.cycleAnchor || profile.settings.weekAnchor || weekStart(new Date()))} onChange={(event) => setStudySetting("cycleAnchor", event.target.value ? weekStart(new Date(event.target.value + "T12:00:00")) : "")} /></div></div>}
        <p className="settings-footnote">Нижняя неделя считается нечётной. Изменения применяются к календарю и расписанию автоматически.</p>
      </section>,
      alerts:<section className="settings-card">
        <label className="settings-toggle"><span><strong>Напоминания включены</strong></span><input type="checkbox" checked={profile.settings.notif !== false} onChange={(event) => setProfileSetting("notif", event.target.checked)} /></label>
        <div className="form-grid">
          <div><label className="field-label" htmlFor="morning-time">Утренний план</label><DateTimeField id="morning-time" type="time" value={String(profile.settings.morning || "07:30")} onChange={(event) => setProfileSetting("morning", event.target.value)} /></div>
          <div><label className="field-label" htmlFor="homework-delay">ДЗ · за сколько минут</label><input id="homework-delay" className="text-field" type="number" min="0" max="10080" value={Number(profile.settings.hwDelay ?? 60)} onChange={(event) => setProfileSetting("hwDelay", Math.max(0, Math.min(10080, Number(event.target.value) || 0)))} /></div>
        </div>
        {([{id:"study",label:"Учёба"},{id:"work",label:"Работа"},{id:"personal",label:"Личные задачи"},{id:"updates",label:"Обновления"}] as const).map(({id,label}) => <label className="settings-toggle" key={id}><span><strong>{label}</strong></span><input type="checkbox" checked={profile.settings.notifications[id] !== false} onChange={(event) => setNotificationSetting(id, event.target.checked)} /></label>)}
        <div className="settings-footnote">Статус разрешения браузера: {notificationPermission === "unsupported" ? "не поддерживается в этом режиме" : notificationPermission === "granted" ? "разрешено" : notificationPermission === "denied" ? "запрещено" : "не запрошено"}. Уведомления браузера могут работать только пока приложение активно или в рамках возможностей установленной PWA.</div>
        <button className="sync-retry" type="button" onClick={() => void requestNotifications()}>Разрешить уведомления</button>
      </section>,
      data:<><section className="settings-card">
        <div className="settings-title"><div className="settings-icon"><Cloud size={18} /></div><div><strong>Синхронизация</strong><span>{syncMessage}</span></div><span className={`sync-indicator ${syncState}`} /></div>
        <button className="sync-retry" type="button" onClick={() => void retrySync()} disabled={syncState === "loading" || syncState === "syncing"}><RefreshCw size={14} /> {syncState === "loading" || syncState === "syncing" ? "Проверяем…" : "Проверить синхронизацию"}</button>
      </section><section className="settings-card">
        <div className="section-heading"><div><h2>Резервная копия</h2></div></div>
        <div className="settings-footnote">Экспорт включает задачи, расписание, предметы, домашние задания, события и настройки.</div>
        <button className="sync-retry" type="button" onClick={exportBackup}>Скачать резервную копию</button>
        <label className="backup-import"><span>Импортировать JSON-копию</span><input type="file" accept=".json,application/json" onChange={(event) => { void importBackup(event.currentTarget.files?.[0]); event.currentTarget.value = ""; }} /></label>
      </section></>
    }}/>
  );
  const renderMore = () => (
    <Suspense fallback={<div className="quiet-empty" role="status">Загружаем инструменты…</div>}>
    <FeatureParity profile={profile} updateProfile={updateProfile} day={day} tomorrow={tomorrow}>
      <button type="button" className="feature-tile more-settings-link" onClick={()=>setSettingsOpen(true)}>
        <span className="feature-tile-icon"><Settings2 size={18}/></span><strong>Настройки</strong><ChevronRight size={16}/>
      </button>
    </FeatureParity>
    </Suspense>
  );

  const addAction = activeTab === "study"
    ? { label: scheduleSpace === "work" ? "Добавить смену" : "Добавить занятие", run: openScheduleForm }
    : activeTab === "plan" ? { label: "Добавить событие", run: openEventComposer }
      : { label: "Добавить задачу", run: openTaskComposer };

  return (
    <MotionConfig reducedMotion="user" transition={reduceMotion ? { duration: 0 } : undefined}>
    <div className="app-shell" data-dots={profile.settings.homeDots!==false} data-tab={settingsOpen?"settings":activeTab} onPointerDownCapture={rememberModalOpener} onFocusCapture={rememberModalOpener}>
      <header className="topbar" inert={!!modalHeading}>
        <button className="wordmark" type="button" onClick={() => {setSettingsOpen(false);setHomeSelection("");setActiveTab("today");}}><span className="wordmark-mark" aria-hidden="true"><CalendarDays size={18} strokeWidth={2.2} /></span><span>MyDay</span></button>
        <div className="topbar-actions">
          <button className="icon-button settings-shortcut" type="button" aria-label={settingsOpen?"Закрыть настройки":"Открыть настройки"} aria-pressed={settingsOpen} onClick={()=>setSettingsOpen(!settingsOpen)}>{settingsOpen?<X size={20}/>:<Settings2 size={20}/>}</button>
          <button className="icon-button" type="button" aria-label="Поиск" onClick={() => {setSettingsOpen(false);setSearchOpen(true);}}><Search size={18} aria-hidden="true" /><span>Поиск</span></button>
          {!settingsOpen && activeTab !== "more" && <button className="add-button" type="button" aria-label={addAction.label} onClick={() => addAction.run()}><Plus size={23} aria-hidden="true" /></button>}
        </div>
      </header>
      <main className="main-content" inert={!!modalHeading}>
        <div className={settingsOpen ? "page-heading prefs-heading" : "page-heading"}>
          {!settingsOpen && activeTab==="today" && <div className="day-sky" aria-hidden="true">
            <div className="celestial"><i className="day-orbit" /><i className="day-orbit" /></div>
            <div className="sky-dust"><i/><i/><i/><i/><i/></div>
            {[0, 1].map(layer => (
              <div key={layer} className="day-wave">
                <svg viewBox="0 0 720 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id={`tide-${layer}`} x1="0" x2="0" y1="0" y2="1">
                      <stop stopColor="var(--crest)" stopOpacity=".82" />
                      <stop offset="1" stopColor="var(--sea)" stopOpacity=".95" />
                    </linearGradient>
                  </defs>
                  <path d="M0 76 C60 76 94 35 180 64 S300 76 360 76 C420 76 454 35 540 64 S660 76 720 76 V120 H0Z"
                    fill={`url(#tide-${layer})`} stroke="var(--crest)" strokeOpacity=".64" strokeWidth=".8" />
                </svg>
              </div>
            ))}
          </div>}
          <div className="page-heading-copy">
            {!settingsOpen && activeTab === "today" && <time className="date-label" dateTime={homeDay}>{isToday||homeTitle==="Завтра"||homeTitle==="Вчера"?dayDateFormat.format(homeDate):homeDate.toLocaleDateString("ru-RU",{weekday:"long"})+" · "+homeDate.getFullYear()}</time>}
            <h1>{settingsOpen?"Настройки":activeTab==="today"?homeTitle:headings[activeTab]}</h1>
            {!settingsOpen && activeTab==="today" && <div className="day-meter">
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9" stroke="currentColor" opacity=".17" fill="none" strokeWidth="3.5"/>
                <motion.circle cx="12" cy="12" r="9" stroke="currentColor" fill="none" strokeLinecap="round" strokeWidth="3.5"
                  initial={{pathLength:0}} animate={{pathLength:totalToday?completedToday/totalToday:isToday?(today.getHours()*60+today.getMinutes())/1440:0}}
                  transition={{duration:reduceMotion?0:.85,ease:"easeOut"}}/>
              </svg>
              <span>{totalToday?"Выполнено задач · "+completedToday+" из "+totalToday:isToday?"Прошло "+Math.floor((today.getHours()*60+today.getMinutes())/14.4)+"% дня":timeline.length?"В плане · "+timeline.length:"Свободный день"}</span>
            </div>}
            {!settingsOpen && nextBlock && <button className="day-focus" type="button" aria-controls="active-block" onClick={()=>{
              const row=document.getElementById("active-block");
              row?.focus({preventScroll:true});
              row?.scrollIntoView({block:"center",behavior:reduceMotion?"instant":"smooth"});
            }}>
              <span>{nextBlock.status==="current"?"Сейчас":Number.isFinite(untilNext) && untilNext>0?"Через "+durationText(untilNext):nextBlock.start}</span>
              <strong>{nextBlock.title}</strong><ChevronRight size={17} aria-hidden="true"/>
            </button>}
          </div>

        </div>
        <div className="task-feedback" role="status">{taskFeedback && <span><Check size={16} aria-hidden="true" />{taskFeedback}</span>}</div>
        <AnimatePresence mode="wait"><motion.section key={settingsOpen?"settings":activeTab} className="content-panel" initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : .1 } }} transition={{ duration: reduceMotion ? 0 : .34, ease: "easeOut" }}>
          {settingsOpen ? renderSettings() : activeTab === "today" ? renderToday() : activeTab === "tasks" ? renderTasks() : activeTab === "plan" ? renderCalendar() : activeTab === "study" ? renderStudy() : renderMore()}
        </motion.section></AnimatePresence>
      </main>
      <AnimatePresence>
        {completion && !modalHeading && tasks.some(task => task.id === completion.id && task.status === 2 && task.doneAt === completion.completedOn) && (
          <motion.div key={completion.id} className="completion-toast"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}
            transition={{ duration: reduceMotion ? 0 : .18 }}>
            <span role="status"><CheckCircle2 size={18} aria-hidden="true" />Задача выполнена</span>
            <button type="button" onClick={() => toggleTask(completion.id, completion)}>Отменить</button>
          </motion.div>
        )}
      </AnimatePresence>
      <nav className="bottom-nav" aria-label="Основная навигация" inert={!!modalHeading}>{tabs.map(({ id, label, Icon }) => <button key={id} className={`nav-item ${activeTab === id ? "active" : ""}`} type="button" aria-current={activeTab === id ? "page" : undefined} onClick={() => {setSettingsOpen(false);if(id==="today" && !settingsOpen){setHomeSelection("");window.scrollTo(0,0);}setActiveTab(id);}}>
        {activeTab === id && <motion.i className="tab-highlight" aria-hidden="true" layoutId="current-tab"
          transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 440, damping: 36 }} />}
        <Icon size={19} strokeWidth={activeTab === id ? 2.1 : 1.7} /><span>{label}</span></button>)}</nav>

      <AnimatePresence>
        {showScheduleForm && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) closeScheduleForm(); }}>
          <motion.form className="task-modal" role="dialog" aria-modal="true" aria-labelledby="schedule-modal-title" initial={{ y: 24, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 18, opacity: 0 }} onSubmit={(event) => { event.preventDefault(); saveScheduleEntry(); }}>
            <div className="modal-grabber" /><div className="modal-head"><div><span className="modal-kicker">{scheduleException !== "none" ? "ИЗМЕНЕНИЕ НА ОДИН ДЕНЬ" : scheduleSpace === "work" ? "РАБОЧИЙ ГРАФИК" : "УЧЕБНОЕ РАСПИСАНИЕ"}</span><h2 id="schedule-modal-title">{scheduleException === "edit" ? "Изменить пару" : scheduleException === "add" ? "Дополнительная пара" : scheduleSpace === "work" ? "Добавить смену" : "Добавить пару"}</h2></div><button data-close-modal className="quiet-icon" type="button" aria-label="Закрыть" onClick={closeScheduleForm}><X size={19} /></button></div>
            <label className="field-label" htmlFor="schedule-title">{scheduleSpace === "work" ? "Название смены" : "Предмет"}</label><input id="schedule-title" className="text-field" data-initial-focus value={scheduleTitle} onChange={(event) => setScheduleTitle(event.target.value)} placeholder={scheduleSpace === "work" ? "Например, доставка" : "Например, Теплотехника"} maxLength={140} required />
            <label className="field-label" htmlFor="schedule-date">Дата</label><DateTimeField id="schedule-date" type="date" value={selectedScheduleDate} onChange={(event) => setSelectedScheduleDate(event.target.value)} required />
            <div className="form-grid"><div><label className="field-label" htmlFor="schedule-start">Начало</label><DateTimeField id="schedule-start" type="time" value={scheduleStart} onChange={(event) => setScheduleStart(event.target.value)} required /></div><div><label className="field-label" htmlFor="schedule-end">Конец</label><DateTimeField id="schedule-end" type="time" value={scheduleEnd} onChange={(event) => setScheduleEnd(event.target.value)} required /></div></div>
            <div className="form-grid"><div><label className="field-label" htmlFor="schedule-room">{scheduleSpace === "work" ? "Место / район" : "Аудитория"}</label><input id="schedule-room" className="text-field" value={scheduleRoom} onChange={(event) => setScheduleRoom(event.target.value)} placeholder="Необязательно" /></div><div><label className="field-label" htmlFor="schedule-teacher">{scheduleSpace === "work" ? "Примечание" : "Преподаватель"}</label><input id="schedule-teacher" className="text-field" value={scheduleTeacher} onChange={(event) => setScheduleTeacher(event.target.value)} placeholder="Необязательно" /></div></div>
            {scheduleSpace === "work" ? <label className="repeat-choice"><input type="checkbox" checked={repeatWeekly} onChange={(event) => setRepeatWeekly(event.target.checked)} /><span><strong>Повторять каждую неделю</strong><small>Если не включать, смена останется только на выбранную дату.</small></span></label> : <p className="modal-hint">{scheduleException !== "none" ? "Изменение коснётся только выбранной даты. Основная сетка расписания останется без изменений." : <>Пара сохранится в выбранном варианте недели: {scheduleWeek === "auto" ? (resolvedStudyWeekForModal(profile, selectedScheduleDate) === "odd" ? "нижняя (нечётная)" : "верхняя (чётная)") : scheduleWeek === "fixed" ? "постоянное расписание" : scheduleWeek === "odd" ? "нижняя (нечётная)" : "верхняя (чётная)"}.</>}</p>}
            <button className="primary-button modal-submit" type="submit" disabled={!scheduleTitle.trim() || scheduleEnd <= scheduleStart}><Plus size={17} /> Сохранить</button>
          </motion.form>
        </motion.div>}
      </AnimatePresence>
      <AnimatePresence>
        {showSubjectForm && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setShowSubjectForm(false); }}>
          <motion.form className="task-modal" role="dialog" aria-modal="true" aria-labelledby="subject-modal-title" initial={{ y: 24, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 18, opacity: 0 }} onSubmit={(event) => { event.preventDefault(); saveSubject(); }}>
            <div className="modal-grabber" /><div className="modal-head"><div><span className="modal-kicker">УЧЁБА</span><h2 id="subject-modal-title">{editingSubjectId ? "Редактировать предмет" : "Новый предмет"}</h2></div><button data-close-modal className="quiet-icon" type="button" aria-label="Закрыть предмет" onClick={() => { setShowSubjectForm(false); setEditingSubjectId(null); }}><X size={19} /></button></div>
            <label className="field-label" htmlFor="subject-name">Название предмета</label><input id="subject-name" className="text-field" data-initial-focus value={subjectName} onChange={(event) => setSubjectName(event.target.value)} placeholder="Например, Теплотехника" maxLength={120} required />
            <label className="repeat-choice"><input type="checkbox" checked={subjectClosed} onChange={(event) => setSubjectClosed(event.target.checked)} /><span><strong>Зачёт получен</strong><small>Предмет останется в истории, но больше не будет считаться активным.</small></span></label>
            <button className="primary-button modal-submit" type="submit" disabled={!subjectName.trim()}><Plus size={17} /> {editingSubjectId ? "Сохранить изменения" : "Сохранить предмет"}</button>
          </motion.form>
        </motion.div>}
        {showHomeworkForm && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setShowHomeworkForm(false); }}>
          <motion.form className="task-modal" role="dialog" aria-modal="true" aria-labelledby="homework-modal-title" initial={{ y: 24, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 18, opacity: 0 }} onSubmit={(event) => { event.preventDefault(); saveHomework(); }}>
            <div className="modal-grabber" /><div className="modal-head"><div><span className="modal-kicker">УЧЁБА</span><h2 id="homework-modal-title">{editingHomeworkId ? "Редактировать задание" : "Новое задание"}</h2></div><button data-close-modal className="quiet-icon" type="button" aria-label="Закрыть задание" onClick={() => { setShowHomeworkForm(false); setEditingHomeworkId(null); }}><X size={19} /></button></div>
            <label className="field-label" htmlFor="homework-title">Что задали?</label><input id="homework-title" className="text-field" data-initial-focus value={homeworkTitle} onChange={(event) => setHomeworkTitle(event.target.value)} placeholder="Например, подготовить лабораторную" maxLength={180} required />
            <label className="field-label" htmlFor="homework-subject">Предмет</label><select id="homework-subject" className="text-field" value={homeworkSubject} onChange={(event) => setHomeworkSubject(event.target.value)}><option value="">Без предмета</option>{profile.subjects.map((subject, index) => <option key={String(subject.id || index)} value={String(subject.id || "")}>{String(subject.name || "Предмет")}</option>)}</select>
            <label className="field-label" htmlFor="homework-description">Описание</label><textarea id="homework-description" className="text-field modal-textarea" value={homeworkDescription} onChange={(event) => setHomeworkDescription(event.target.value)} placeholder="Подробности задания (необязательно)" maxLength={1200} />
            <label className="field-label" htmlFor="homework-date">Срок</label><DateTimeField id="homework-date" type="date" value={homeworkDue} onChange={(event) => setHomeworkDue(event.target.value)} />
            <label className="field-label" htmlFor="homework-status">Статус</label><select id="homework-status" className="text-field" value={homeworkStatus} onChange={(event) => setHomeworkStatus(Number(event.target.value))}><option value={0}>В работе</option><option value={2}>Выполнено</option></select>
            <button className="primary-button modal-submit" type="submit" disabled={!homeworkTitle.trim()}><Plus size={17} /> {editingHomeworkId ? "Сохранить изменения" : "Сохранить задание"}</button>
          </motion.form>
        </motion.div>}
        {showEventForm && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setShowEventForm(false); }}>
          <motion.form className="task-modal" role="dialog" aria-modal="true" aria-labelledby="event-modal-title" initial={{ y: 24, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 18, opacity: 0 }} onSubmit={(event) => { event.preventDefault(); saveEvent(); }}>
            <div className="modal-grabber" /><div className="modal-head"><div><span className="modal-kicker">КАЛЕНДАРЬ</span><h2 id="event-modal-title">{editingEventId ? "Редактировать событие" : "Новое событие"}</h2></div><button data-close-modal className="quiet-icon" type="button" aria-label="Закрыть событие" onClick={() => { setShowEventForm(false); setEditingEventId(null); }}><X size={19} /></button></div>
            <label className="field-label" htmlFor="event-title">Название</label><input id="event-title" className="text-field" data-initial-focus value={eventTitle} onChange={(event) => setEventTitle(event.target.value)} placeholder="Например, встреча или дедлайн" maxLength={140} required />
            <label className="field-label" htmlFor="event-date">Дата</label><DateTimeField id="event-date" type="date" value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)} required />
            <div className="form-grid"><div><label className="field-label" htmlFor="event-time">Начало</label><DateTimeField id="event-time" type="time" value={eventTime} onChange={(event) => setEventTime(event.target.value)} /></div><div><label className="field-label" htmlFor="event-end-time">Окончание</label><DateTimeField id="event-end-time" type="time" value={eventEndTime} onChange={(event) => setEventEndTime(event.target.value)} /></div></div>
            <label className="field-label" htmlFor="event-type">Тип</label><select id="event-type" className="text-field" value={eventType} onChange={(event) => setEventType(event.target.value)}><option>Событие</option><option>Встреча</option><option>Дедлайн</option><option>Личное</option><option>Работа</option><option>Учёба</option></select>
            <label className="field-label" htmlFor="event-note">Заметка</label><input id="event-note" className="text-field" value={eventNote} onChange={(event) => setEventNote(event.target.value)} placeholder="Необязательно" maxLength={300} />
            <button className="primary-button modal-submit" type="submit" disabled={!eventTitle.trim() || (!!eventEndTime && eventEndTime < eventTime)}><Plus size={17} /> {editingEventId ? "Сохранить изменения" : "Сохранить событие"}</button>
          </motion.form>
        </motion.div>}
        {showTaskForm && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setShowTaskForm(false); }}>
          <motion.form className="task-modal" role="dialog" aria-modal="true" aria-labelledby="task-modal-title" initial={{ y: 24, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 18, opacity: 0 }} onSubmit={(event) => { event.preventDefault(); saveTask(); }}>
            <div className="modal-grabber" /><div className="modal-head"><h2 id="task-modal-title">{editingTaskId ? "Редактировать задачу" : "Добавить задачу"}</h2><button data-close-modal className="quiet-icon" type="button" aria-label="Закрыть" onClick={() => { setShowTaskForm(false); setEditingTaskId(null); }}><X size={19} /></button></div>
            <label className="field-label" htmlFor="task-title">Что нужно сделать?</label><input id="task-title" className="text-field" data-initial-focus value={taskTitle} onChange={(event) => setTaskTitle(event.target.value)} placeholder="Например, сдать лабораторную" maxLength={180} required />
            <DueChoices value={taskDue} today={day} tomorrow={tomorrow} onChange={setTaskDue} customLabel={formatDate(taskDue)} />
            <details className="disclosure composer-disclosure" id="task-advanced">
              <summary><span>Дополнительные поля</span><ChevronDown size={16} aria-hidden="true" /></summary>
              <div className="disclosure-content">
                <label className="field-label" htmlFor="task-description">Описание</label><textarea id="task-description" className="text-field modal-textarea" value={taskDescription} onChange={(event) => setTaskDescription(event.target.value)} placeholder="Подробности, ссылка или заметка (необязательно)" maxLength={1200} />
                <label className="field-label" htmlFor="task-category">Категория</label><input id="task-category" className="text-field" value={taskCategory} onChange={(event) => setTaskCategory(event.target.value)} placeholder="Например, Личные дела" maxLength={60} />
                <div className="form-grid"><div><label className="field-label" htmlFor="task-date">Другая дата</label><DateTimeField id="task-date" type="date" value={taskDue} onChange={(event) => setTaskDue(event.target.value)} /></div><div><label className="field-label" htmlFor="task-priority">Приоритет</label><select id="task-priority" className="text-field" value={taskPriority} onChange={(event) => setTaskPriority(Number(event.target.value))}><option value={0}>Низкий</option><option value={1}>Обычный</option><option value={2}>Высокий</option></select></div></div>
                <div className="form-grid"><div><label className="field-label" htmlFor="task-minutes">Оценка времени, минут</label><input id="task-minutes" className="text-field" type="number" min={0} max={1440} step="any" value={taskMinutes} onChange={(event) => setTaskMinutes(Math.max(0, Math.min(1440, Number(event.target.value) || 0)))} /></div></div>
                <div className="task-subtasks-editor">
                  <label className="field-label" htmlFor="task-subtask-input">Подзадачи</label>
                  {taskSubtasks.map((item) => <div className="subtask-editor-row" key={item.id}><button type="button" className={item.d ? "feature-check checked" : "feature-check"} aria-label={item.d ? "Вернуть подзадачу" : "Выполнить подзадачу"} onClick={() => toggleTaskSubtask(item.id)}>{item.d ? <Check size={16} /> : <Circle size={18} />}</button><span className={item.d ? "subtask-done" : ""}>{item.t}</span><button type="button" className="quiet-icon" aria-label="Удалить подзадачу" onClick={() => deleteTaskSubtask(item.id)}><Trash2 size={15} /></button></div>)}
                  <div className="feature-inline-form"><input id="task-subtask-input" className="text-field" value={newTaskSubtask} onChange={(event) => setNewTaskSubtask(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); addTaskSubtask(); } }} placeholder="Добавить подзадачу" maxLength={120} /><button type="button" className="sync-retry" onClick={addTaskSubtask} disabled={!newTaskSubtask.trim()}>Добавить</button></div>
                </div>
                <label className="field-label" htmlFor="task-repeat">Повтор</label><select id="task-repeat" className="text-field" value={taskRepeat} onChange={(event) => setTaskRepeat(event.target.value)}><option value="">Не повторять</option><option value="d">Каждый день</option><option value="w">Каждую неделю</option><option value="m">Каждый месяц</option></select>
                <label className="field-label" htmlFor="task-space">Пространство</label><select id="task-space" className="text-field" value={taskSpace} onChange={(event) => { const value = event.target.value as typeof taskSpace; setTaskSpace(value); setTaskCategory(value === "study" ? "Учёба" : value === "work" ? "Работа и проекты" : "Личные дела"); }}><option value="personal">Личные дела</option><option value="study">Учёба</option><option value="work">Работа</option></select>
              </div>
            </details>
            <button className="primary-button modal-submit" type="submit" disabled={!taskTitle.trim()}><Plus size={17} /> {editingTaskId ? "Сохранить изменения" : "Сохранить задачу"}</button>
          </motion.form>
        </motion.div>}
        {searchOpen && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setSearchOpen(false); }}>
          <motion.div className="search-modal" role="dialog" aria-modal="true" aria-labelledby="search-modal-title" initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 10, opacity: 0 }}>
            <div className="modal-head"><h2 id="search-modal-title">Поиск по MYDAY</h2><button data-close-modal className="quiet-icon" aria-label="Закрыть поиск" onClick={() => setSearchOpen(false)}><X size={19} /></button></div>
            <input className="text-field" data-initial-focus aria-label="Поиск по MYDAY" value={searchText} onChange={(event) => setSearchText(event.target.value)} placeholder="Задачи и события…" />
            <div className="search-results">{matchingSearch.map((item) => <button key={item.id} onClick={() => { setSearchOpen(false); if (item.kind === "event") { showCalendarDate(item.date); setActiveTab("plan"); } else if (item.kind === "homework") { setSelectedScheduleDate(item.date); setScheduleSpace("study"); setActiveTab("study"); } else { resetFilters(); setFilter("all"); setActiveTab("tasks"); } }}><Search size={15} /><span><strong>{item.title}</strong><small>{item.detail}</small></span></button>)}
              {searchText.trim() && !matchingSearch.length && <p>Ничего не найдено</p>}</div>
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}

export default App;
