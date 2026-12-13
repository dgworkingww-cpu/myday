import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { CalendarDays, Check, ChevronDown, ChevronRight, ClipboardList, FileText, Plus, Trash2, BriefcaseBusiness, Sparkles, StickyNote, Settings2, GraduationCap, Mic, MicOff, Send } from "lucide-react";
import { workForDate } from "./domain/schedule";
import { getTelegramWebApp } from "./platform/telegram";
import DueChoices from "./DueChoices";
import { normalizeProfile, type MydayLesson, type MydayProfile, type MydayTask } from "./types/profile";

type SpeechResultEvent = { results: ArrayLike<ArrayLike<{ transcript?: string }>> };
type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechResultEvent) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

type Props = {
  profile: MydayProfile;
  updateProfile: (updater: (current: MydayProfile) => MydayProfile) => void;
  day: string;
  tomorrow: string;
  children: ReactNode;
};

const keyOf = (date: Date) => date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
const today = () => keyOf(new Date());
const telegramAssistant = "https://t.me/MYDAY20_BOT";
const uid = () => globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2, 11);
const dayNames = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
const patternKinds: Record<string, string> = { "Д": "day", "Н": "night", "О": "recovery", "В": "off", "Р": "work" };
const startOfWeek = (date: Date) => { const value = new Date(date); value.setHours(12, 0, 0, 0); value.setDate(value.getDate() - ((value.getDay() + 6) % 7)); return keyOf(value); };
const isoWeek = (date: Date) => { const value = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())); const day = value.getUTCDay() || 7; value.setUTCDate(value.getUTCDate() + 4 - day); return Math.ceil(((value.getTime() - Date.UTC(value.getUTCFullYear(), 0, 1)) / 86400000 + 1) / 7); };
function studyWeekFor(profile: MydayProfile, date: Date): "odd" | "even" {
  const anchor = String(profile.settings.weekAnchor || startOfWeek(new Date()));
  const base = String(profile.settings.weekAnchorType || (((isoWeek(new Date()) + Number(profile.settings.shift || 0)) % 2) === 1 ? "odd" : "even"));
  const [ay, am, ad] = anchor.split("-").map(Number);
  const [by, bm, bd] = startOfWeek(date).split("-").map(Number);
  const weeks = Math.floor((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 604800000);
  return ((base === "odd" ? 0 : 1) + weeks % 2 + 2) % 2 === 0 ? "odd" : "even";
}
function lessonsForDate(profile: MydayProfile, key: string): MydayLesson[] {
  const date = new Date(key + "T12:00:00"), day = String(date.getDay()), mode = String(profile.scheduleConfig.studyMode || "alternating");
  let base: MydayLesson[] = [];
  if (mode === "fixed") base = [...(profile.sched.fixed[day] || [])];
  else if (mode === "dates") base = [...((profile.sched.dates[key] || {})[day] || [])];
  else if (mode === "cycle") {
    const anchor = String(profile.scheduleConfig.cycleAnchor || profile.settings.weekAnchor || startOfWeek(date));
    const [ay, am, ad] = anchor.split("-").map(Number), [by, bm, bd] = startOfWeek(date).split("-").map(Number);
    const weeks = Math.floor((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 604800000);
    const length = Math.max(2, Math.min(4, Number(profile.scheduleConfig.cycleWeeks) || 2));
    const index = String(((weeks % length) + length) % length);
    base = [...((profile.sched.cycle[index] || {})[day] || [])];
  } else {
    const week = studyWeekFor(profile, date);
    base = [...(mode === "hybrid" ? profile.sched.fixed[day] || [] : []), ...(profile.sched[week][day] || [])];
  }
  const changes = profile.exc.filter((entry) => entry.date === key);
  const updated = base.map((lesson) => {
    const change = changes.find((entry) => entry.lid === lesson.id);
    if (!change) return lesson;
    return change.type === "cancel" ? null : { ...lesson, ...((change.o && typeof change.o === "object" ? change.o : {}) as object) };
  }).filter(Boolean) as MydayLesson[];
  changes.filter((entry) => entry.type === "add").forEach((entry) => updated.push({ id: String(entry.id || uid()), ...((entry.o && typeof entry.o === "object" ? entry.o : {}) as object) } as MydayLesson));
  const unique = new Map<string, MydayLesson>();
  updated.forEach((lesson) => { const signature = [lesson.subj, lesson.s, lesson.e, lesson.room, lesson.teacher].map((value) => String(value || "").trim().toLowerCase()).join("|"); if (!unique.has(signature)) unique.set(signature, lesson); });
  return [...unique.values()].sort((a, b) => a.s.localeCompare(b.s));
}

export default function FeatureParity({ profile, updateProfile, day, tomorrow, children }: Props) {
  const [page, setPage] = useState("home");
  const openedTool = useRef<HTMLButtonElement | null>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    if (page === "home") openedTool.current?.focus();
    else {
      window.scrollTo(0, 0);
      backButton.current?.focus({ preventScroll: true });
    }
  }, [page]);
  const [habitName, setHabitName] = useState("");
  const [noteText, setNoteText] = useState("");
  const [quickText, setQuickText] = useState("");
  const [quickFeedback, setQuickFeedback] = useState("");
  const [quickType, setQuickType] = useState<"task" | "note">("task");
  const [quickDue, setQuickDue] = useState(today());
  const [quickSpace, setQuickSpace] = useState<"personal" | "study" | "work">("personal");
  const [voiceListening, setVoiceListening] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState("");
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const [bulkText, setBulkText] = useState("");
  const [bulkDate, setBulkDate] = useState(today());
  const [copyDate, setCopyDate] = useState(today());
  const [workDate, setWorkDate] = useState(today());
  const [patternText, setPatternText] = useState(() => {
    const pattern = Array.isArray(profile.workConfig.pattern) ? profile.workConfig.pattern : ["work", "work", "off", "off"];
    return pattern.map((item) => {
      const kind = typeof item === "object" && item ? String((item as Record<string, unknown>).type || "") : String(item);
      return kind === "day" ? "Д" : kind === "night" ? "Н" : kind === "recovery" ? "О" : kind === "off" ? "В" : "Р";
    }).join("");
  });

  const patch = (fn: (current: MydayProfile) => MydayProfile) => updateProfile((current) => normalizeProfile(fn(current)));
  const currentShift = workForDate(profile, workDate)[0];
  useEffect(() => {
    const pattern = Array.isArray(profile.workConfig.pattern) ? profile.workConfig.pattern : ["work", "work", "off", "off"];
    setPatternText(pattern.map((item) => { const kind = typeof item === "object" && item ? String((item as Record<string, unknown>).type || "") : String(item); return kind === "day" ? "Д" : kind === "night" ? "Н" : kind === "recovery" ? "О" : kind === "off" ? "В" : "Р"; }).join(""));
  }, [profile.workConfig.pattern]);
  const nextDays = useMemo(() => Array.from({ length: 14 }, (_, index) => {
    const date = new Date(workDate + "T12:00:00");
    date.setDate(date.getDate() + index);
    const key = keyOf(date);
    return { key, shift: workForDate(profile, key)[0] };
  }), [profile, workDate]);

  const addHabit = () => {
    const name = habitName.trim();
    if (!name) return;
    patch((current) => ({ ...current, habits: [...current.habits, { id: uid(), name, log: {} }] }));
    setHabitName("");
  };
  const toggleHabit = (id: string) => patch((current) => ({
    ...current,
    habits: current.habits.map((habit) => {
      if (String(habit.id) !== id) return habit;
      const log = { ...((habit.log && typeof habit.log === "object" ? habit.log : {}) as Record<string, unknown>) };
      if (log[today()]) delete log[today()]; else log[today()] = true;
      return { ...habit, log };
    }),
  }));
  const deleteHabit = (id: string) => patch((current) => ({ ...current, habits: current.habits.filter((habit) => String(habit.id) !== id) }));

  const toggleVoiceCapture = () => {
    if (voiceListening) {
      recognitionRef.current?.stop();
      setVoiceListening(false);
      return;
    }
    const speechWindow = window as Window & { SpeechRecognition?: SpeechRecognitionConstructor; webkitSpeechRecognition?: SpeechRecognitionConstructor };
    const Recognition = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
    if (!Recognition) {
      setVoiceMessage("Распознавание речи в этом браузере недоступно. Можно использовать диктовку клавиатуры или голосовой ввод в Telegram-боте.");
      return;
    }
    try {
      const recognition = new Recognition();
      recognition.lang = "ru-RU";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onresult = (event) => {
        const transcript = Array.from(event.results).map((result) => result[0]?.transcript || "").join(" ").trim();
        if (transcript) {
          setQuickText((current) => current.trim() ? current.trim() + " " + transcript : transcript);
          setVoiceMessage("Речь распознана. Проверь текст перед сохранением.");
        }
      };
      recognition.onerror = (event) => {
        setVoiceMessage(event.error === "not-allowed" ? "Нет доступа к микрофону. Разреши его в настройках браузера." : "Не удалось распознать речь. Попробуй ещё раз.");
        setVoiceListening(false);
      };
      recognition.onend = () => setVoiceListening(false);
      recognitionRef.current = recognition;
      setVoiceMessage("Слушаю… Говори после сигнала браузера.");
      setVoiceListening(true);
      recognition.start();
    } catch {
      setVoiceListening(false);
      setVoiceMessage("Не удалось запустить микрофон. Используй диктовку клавиатуры.");
    }
  };

  useEffect(() => () => {
    recognitionRef.current?.stop();
  }, []);

  const saveQuickCapture = () => {
    const value = quickText.trim();
    if (!value) return;
    if (quickType === "note") {
      patch((current) => ({ ...current, inbox: [{ id: uid(), text: value, date: today(), createdAt: new Date().toISOString() }, ...current.inbox] }));
    } else {
      const category = quickSpace === "study" ? "Учёба" : quickSpace === "work" ? "Работа и проекты" : "Личные дела";
      const task: MydayTask = { id: uid(), title: value, desc: "", space: quickSpace, cat: category, due: quickDue, prio: 1, status: 0 };
      patch((current) => ({ ...current, tasks: [task, ...current.tasks] }));
    }
    setQuickText("");
    setQuickFeedback(quickType === "task" ? "Задача добавлена" : "Заметка сохранена");
  };

  const addNote = () => {
    const text = noteText.trim();
    if (!text) return;
    patch((current) => ({ ...current, inbox: [{ id: uid(), text, date: today(), createdAt: new Date().toISOString() }, ...current.inbox] }));
    setNoteText("");
  };
  const noteToTask = (id: string) => patch((current) => {
    const note = current.inbox.find((item) => String(item.id) === id);
    if (!note) return current;
    const task: MydayTask = { id: uid(), title: String(note.text || "Новая задача"), desc: "", space: "personal", cat: "Личные дела", due: "", prio: 1, status: 0 };
    return { ...current, tasks: [task, ...current.tasks], inbox: current.inbox.filter((item) => String(item.id) !== id) };
  });
  const deleteNote = (id: string) => patch((current) => ({ ...current, inbox: current.inbox.filter((item) => String(item.id) !== id) }));

  const saveWorkCycle = () => {
    const chars = [...patternText.toUpperCase().replace(/[^ДНОВР]/g, "")].slice(0, 28);
    if (!chars.length) return;
    const pattern = chars.map((char) => patternKinds[char] || "work");
    patch((current) => ({ ...current, workConfig: {
      ...current.workConfig, mode: "rotation", pattern,
      anchorDate: String(current.workConfig.anchorDate || today()),
      dayStart: String(current.workConfig.dayStart || "08:00"),
      dayEnd: String(current.workConfig.dayEnd || "20:00"),
      nightStart: String(current.workConfig.nightStart || "20:00"),
      nightEnd: String(current.workConfig.nightEnd || "08:00"),
      exceptions: current.workConfig.exceptions || {},
    } }));
    setPatternText(chars.join(""));
  };
  const setWorkField = (field: string, value: string) => patch((current) => ({ ...current, workConfig: { ...current.workConfig, [field]: value } }));
  const toggleWorkException = () => patch((current) => {
    const exceptions = { ...((current.workConfig.exceptions || {}) as Record<string, unknown>) };
    const existing = exceptions[workDate];
    if (existing) delete exceptions[workDate];
    else exceptions[workDate] = currentShift ? { off: true } : { off: false };
    return { ...current, workConfig: { ...current.workConfig, mode: "rotation", exceptions } };
  });

  const dashboard = (profile.settings.dashboard && typeof profile.settings.dashboard === "object" ? profile.settings.dashboard : {}) as Record<string, boolean>;
  const widgetKeys = ["habits", "notes"];
  const storedOrder = Array.isArray(profile.settings.dashboardOrder) ? profile.settings.dashboardOrder.map(String) : [];
  const dashboardOrder = ["workShift", ...new Set([...storedOrder.filter((key) => widgetKeys.includes(key)), ...widgetKeys])];
  const toggleWidget = (key: string, enabled: boolean) => patch((current) => ({ ...current, settings: { ...current.settings, dashboard: { ...((current.settings.dashboard || {}) as object), [key]: enabled } } }));
  const moveWidget = (key: string, target: string) => patch((current) => {
    const stored = Array.isArray(current.settings.dashboardOrder) ? current.settings.dashboardOrder.map(String) : [];
    const order = [...new Set([...stored, ...dashboardOrder])];
    const from = order.indexOf(key);
    const to = order.indexOf(target);
    [order[from], order[to]] = [order[to], order[from]];
    return { ...current, settings: { ...current.settings, dashboardOrder: order } };
  });
  const setUni = (field: string, value: string) => patch((current) => ({ ...current, uni: { ...current.uni, [field]: value } }));

  const addBulk = () => {
    const rows = bulkText.split(/\r?\n/).map((line) => line.split("|").map((part) => part.trim())).filter((parts) => parts[0] && parts[1] && parts[2]);
    if (!rows.length) return;
    patch((current) => {
      const additions = rows.filter((parts) => /^([01]?\d|2[0-3]):[0-5]\d$/.test(parts[1]) && /^([01]?\d|2[0-3]):[0-5]\d$/.test(parts[2]) && parts[2] > parts[1]).map((parts) => ({
        date: bulkDate, id: uid(), type: "add", o: { subj: parts[0], s: parts[1], e: parts[2], room: parts[3] || "", teacher: parts[4] || "" },
      }));
      if (!additions.length) return current;
      const existing = current.exc.filter((entry) => entry.date === bulkDate);
      const fingerprints = new Set(existing.map((entry) => {
        const value = (entry.o && typeof entry.o === "object" ? entry.o : {}) as Record<string, unknown>;
        return [value.subj, value.s, value.e, value.room, value.teacher].map((x) => String(x || "").toLowerCase()).join("|");
      }));
      const unique = additions.filter((entry) => {
        const value = entry.o as Record<string, unknown>;
        const key = [value.subj, value.s, value.e, value.room, value.teacher].map((x) => String(x || "").toLowerCase()).join("|");
        if (fingerprints.has(key)) return false;
        fingerprints.add(key);
        return true;
      });
      return { ...current, exc: [...current.exc, ...unique] };
    });
    setBulkText("");
  };
  const copyScheduleTemplate = (allDays: boolean) => {
    const sourceWeek = studyWeekFor(profile, new Date(bulkDate + "T12:00:00"));
    const targetWeek = sourceWeek === "odd" ? "even" : "odd";
    const sourceLabel = sourceWeek === "odd" ? "нижней" : "верхней";
    const targetLabel = targetWeek === "odd" ? "нижнюю" : "верхнюю";
    const scope = allDays ? "всю неделю" : "выбранный день";
    if (!window.confirm("Заменить " + scope + " в " + targetLabel + " неделе копией из " + sourceLabel + "?")) return;
    patch((current) => {
      const source = current.sched[sourceWeek] || {};
      const target = { ...(current.sched[targetWeek] || {}) };
      const days = allDays ? [0, 1, 2, 3, 4, 5, 6] : [new Date(bulkDate + "T12:00:00").getDay()];
      days.forEach((day) => { target[String(day)] = (source[String(day)] || []).map((lesson) => ({ ...lesson, id: uid() })); });
      return { ...current, sched: { ...current.sched, [targetWeek]: target } };
    });
  };

  const copyLessons = () => patch((current) => {
    const source = lessonsForDate(current, bulkDate);
    const cloned = source.map((lesson) => ({ date: copyDate, id: uid(), type: "add", o: { subj: lesson.subj, s: lesson.s, e: lesson.e, room: lesson.room || "", teacher: lesson.teacher || "" } }));
    const currentTarget = current.exc.filter((entry) => entry.date === copyDate && entry.type === "add");
    const keys = new Set(currentTarget.map((entry) => {
      const value = (entry.o && typeof entry.o === "object" ? entry.o : {}) as Record<string, unknown>;
      return [value.subj, value.s, value.e].map((x) => String(x || "").toLowerCase()).join("|");
    }));
    const unique = cloned.filter((entry) => {
      const value = entry.o as Record<string, unknown>;
      const key = [value.subj, value.s, value.e].map((x) => String(x || "").toLowerCase()).join("|");
      if (keys.has(key)) return false;
      keys.add(key);
      return true;
    });
    return { ...current, exc: [...current.exc, ...unique] };
  });

  const quickTools = [
    ["quick", "Быстрый ввод", Plus],
    ["inbox", "Входящие", StickyNote],
    ["week", "План недели", CalendarDays],
  ] as const;
  const moreTools = [
    ["habits", "Привычки", Sparkles],
    ["work", "Сменный график", BriefcaseBusiness],
    ["dashboard", "Главный экран", Settings2],
    ["stats", "Статистика", ClipboardList],
    ["university", "Университет", GraduationCap],
    ["schedule", "Расписание списком", CalendarDays],
  ] as const;
  const toolTiles = (tools: ReadonlyArray<readonly [string, string, typeof Plus]>) => tools.map(([id, title, Icon]) => (
    <button className="feature-tile" key={id} type="button" onClick={(event) => {
      openedTool.current = event.currentTarget;
      if (id === "quick" && !quickText) { setQuickDue(day); setQuickFeedback(""); }
      setPage(id);
    }}><span className="feature-tile-icon"><Icon size={18} aria-hidden="true" /></span><strong>{title}</strong><ChevronRight size={16} aria-hidden="true" /></button>
  ));
  const goBack = <button ref={backButton} className="feature-back" type="button" onClick={() => setPage("home")}>‹ Все инструменты</button>;

  return (
    <div className="feature-parity">
      <div className="more-home" hidden={page !== "home"}>
          <div className="feature-grid quick-tools">
            {toolTiles(quickTools)}
            <a className="feature-tile" href={"../ocr.html?from=next" + (profile.settings.theme === "light" || profile.settings.theme === "dark" ? `&theme=${profile.settings.theme}` : "")}><span className="feature-tile-icon"><FileText size={18} aria-hidden="true" /></span><strong>Разобрать документ</strong><ChevronRight size={16} aria-hidden="true" /></a>
            <a className="feature-tile" href={telegramAssistant} onClick={(event) => {
              const telegram = getTelegramWebApp();
              if (telegram?.initData && telegram.openTelegramLink) {
                telegram.openTelegramLink(telegramAssistant);
                event.preventDefault();
              }
            }}><span className="feature-tile-icon"><Send size={18} aria-hidden="true" /></span><strong>Telegram-ассистент</strong><ChevronRight size={16} aria-hidden="true" /></a>
          </div>
          <details className="disclosure" id="more-tools">
            <summary><span>Другие инструменты</span><ChevronDown size={16} aria-hidden="true" /></summary>
            <div className="disclosure-content feature-grid">
              {toolTiles(moreTools)}
              <a className="feature-tile" href="../index.html?open=schedule-import"><span className="feature-tile-icon"><FileText size={18} aria-hidden="true" /></span><strong>Импорт расписания из Excel/CSV</strong><ChevronRight size={16} aria-hidden="true" /></a>
            </div>
          </details>
          {children}
      </div>
      {page !== "home" && (
        <>
          {goBack}
          {page === "quick" && <section className="settings-card">
            <div className="section-heading"><div><h2>Быстрый ввод</h2><p>Запиши мысль или сразу преврати её в задачу</p></div></div>
            <div className="filter-row"><button className={quickType === "task" ? "selected" : ""} onClick={() => setQuickType("task")}>Задача</button><button className={quickType === "note" ? "selected" : ""} onClick={() => setQuickType("note")}>Заметка</button></div>
            <label className="field-label" htmlFor="quick-text">Что нужно записать?</label><textarea id="quick-text" className="text-field feature-textarea" value={quickText} onChange={(event) => { setQuickText(event.target.value); setQuickFeedback(""); }} placeholder={quickType === "task" ? "Например, отправить преподавателю лабораторную" : "Идея, мысль или то, что нельзя забыть"} maxLength={500} />
            <button type="button" className={voiceListening ? "sync-retry active" : "sync-retry"} onClick={toggleVoiceCapture}><>{voiceListening ? <MicOff size={16} /> : <Mic size={16} />}{voiceListening ? "Остановить диктовку" : "Продиктовать голосом"}</></button>
            {voiceMessage && <p className="settings-footnote" aria-live="polite">{voiceMessage}</p>}
            {quickType === "task" && <>
              <DueChoices value={quickDue} today={day} tomorrow={tomorrow} onChange={setQuickDue} customLabel={quickDue && new Date(quickDue + "T12:00:00").toLocaleDateString("ru-RU")} />
              <details className="disclosure">
                <summary><span>Дополнительные поля</span><ChevronDown size={16} aria-hidden="true" /></summary>
                <div className="disclosure-content form-grid">
                  <div><label className="field-label" htmlFor="quick-due">Другая дата</label><input id="quick-due" className="text-field" type="date" value={quickDue} onChange={(event) => setQuickDue(event.target.value)} /></div>
                  <div><label className="field-label" htmlFor="quick-space">Пространство</label><select id="quick-space" className="text-field" value={quickSpace} onChange={(event) => setQuickSpace(event.target.value as typeof quickSpace)}><option value="personal">Личное</option><option value="study">Учёба</option><option value="work">Работа</option></select></div>
                </div>
              </details>
            </>}
            <button type="button" className="primary-button" onClick={saveQuickCapture} disabled={!quickText.trim()}><Plus size={15} aria-hidden="true" /> {quickType === "task" ? "Добавить задачу" : "Сохранить заметку"}</button>
            <div role="status" className="quick-feedback">{quickFeedback}</div>
          </section>}
          {page === "habits" && <section className="settings-card">
            <div className="section-heading"><div><h2>Привычки</h2><p>Небольшие повторяющиеся действия, без геймификации</p></div></div>
            <form className="feature-inline-form" onSubmit={(event) => { event.preventDefault(); addHabit(); }}><input id="habit-name" className="text-field" value={habitName} onChange={(event) => setHabitName(event.target.value)} placeholder="Например, 10 минут чтения" maxLength={100} /><button className="primary-button" disabled={!habitName.trim()}><Plus size={15} /> Добавить</button></form>
            {profile.habits.length ? <div className="feature-list">{profile.habits.map((habit, index) => {
              const log = (habit.log && typeof habit.log === "object" ? habit.log : {}) as Record<string, unknown>;
              const checked = Boolean(log[today()]);
              const total = Object.values(log).filter(Boolean).length;
              return <div className="feature-row" key={String(habit.id || index)}><button className={checked ? "feature-check checked" : "feature-check"} aria-label={checked ? "Снять отметку" : "Отметить привычку"} onClick={() => toggleHabit(String(habit.id || ""))}>{checked ? <Check size={16} /> : <span />}</button><div className="feature-copy"><strong>{String(habit.name || "Привычка")}</strong><small>{total} отметок всего</small></div><button className="quiet-icon" aria-label="Удалить привычку" onClick={() => deleteHabit(String(habit.id || ""))}><Trash2 size={15} /></button></div>;
            })}</div> : <p className="feature-empty">Пока нет привычек. Добавь только то, что действительно хочешь отслеживать.</p>}
          </section>}
          {page === "inbox" && <section className="settings-card">
            <div className="section-heading"><div><h2>Входящие</h2><p>Сначала записать мысль, потом решить, что с ней делать</p></div></div>
            <form className="feature-inline-form" onSubmit={(event) => { event.preventDefault(); addNote(); }}><input className="text-field" value={noteText} onChange={(event) => setNoteText(event.target.value)} placeholder="Быстрая заметка или идея…" maxLength={300} /><button className="primary-button" disabled={!noteText.trim()}><Plus size={15} /> Записать</button></form>
            {profile.inbox.length ? <div className="feature-list">{profile.inbox.map((item, index) => <div className="feature-row" key={String(item.id || index)}><StickyNote size={17} /><div className="feature-copy"><strong>{String(item.text || "Заметка")}</strong><small>{String(item.date || "Без даты")}</small></div><button className="sync-retry" onClick={() => noteToTask(String(item.id || ""))}>В задачу</button><button className="quiet-icon" aria-label="Удалить заметку" onClick={() => deleteNote(String(item.id || ""))}><Trash2 size={15} /></button></div>)}</div> : <p className="feature-empty">Входящие пусты.</p>}
          </section>}
          {page === "work" && <section className="settings-card">
            <div className="section-heading"><div><h2>Сменный график</h2><p>Д · дневная, Н · ночная, О · отсыпной, В · выходной, Р · обычная смена</p></div></div>
            <label className="field-label" htmlFor="work-pattern">Цикл</label><input id="work-pattern" className="text-field" value={patternText} onChange={(event) => setPatternText(event.target.value.toUpperCase().replace(/[^ДНОВР]/g, "").slice(0, 28))} placeholder="ДНОВ" />
            <div className="feature-preset-row"><button className="sync-retry" onClick={() => setPatternText("ДНОВ")}>День/ночь/отсыпной/выходной</button><button className="sync-retry" onClick={() => setPatternText("РРВВ")}>2/2</button><button className="sync-retry" onClick={() => setPatternText("РРРРРВВ")}>5/2</button><button className="sync-retry" onClick={() => setPatternText("РВВВ")}>1/3</button></div>
            <div className="form-grid"><div><label className="field-label" htmlFor="work-anchor">Первый день цикла</label><input id="work-anchor" className="text-field" type="date" value={String(profile.workConfig.anchorDate || today())} onChange={(event) => setWorkField("anchorDate", event.target.value)} /></div><div><label className="field-label" htmlFor="work-until">Повторять до</label><input id="work-until" className="text-field" type="date" value={String(profile.workConfig.endDate || "")} onChange={(event) => setWorkField("endDate", event.target.value)} /></div></div>
            <div className="form-grid"><div><label className="field-label" htmlFor="work-day-start">День · начало</label><input id="work-day-start" className="text-field" type="time" value={String(profile.workConfig.dayStart || "08:00")} onChange={(event) => setWorkField("dayStart", event.target.value)} /></div><div><label className="field-label" htmlFor="work-day-end">День · конец</label><input id="work-day-end" className="text-field" type="time" value={String(profile.workConfig.dayEnd || "20:00")} onChange={(event) => setWorkField("dayEnd", event.target.value)} /></div></div>
            <div className="form-grid"><div><label className="field-label" htmlFor="work-night-start">Ночь · начало</label><input id="work-night-start" className="text-field" type="time" value={String(profile.workConfig.nightStart || "20:00")} onChange={(event) => setWorkField("nightStart", event.target.value)} /></div><div><label className="field-label" htmlFor="work-night-end">Ночь · конец</label><input id="work-night-end" className="text-field" type="time" value={String(profile.workConfig.nightEnd || "08:00")} onChange={(event) => setWorkField("nightEnd", event.target.value)} /></div></div>
            <div className="feature-preset-row"><button className="primary-button" onClick={saveWorkCycle}>Сохранить цикл</button><button className="sync-retry" onClick={() => patch((current) => ({ ...current, workConfig: { ...current.workConfig, mode: "weekly" } }))}>Одинаковая неделя</button></div>
            <div className="feature-week-list"><div className="section-heading"><div><h3>Следующие 14 дней</h3><p>Расписание рассчитывается автоматически</p></div></div><label className="field-label" htmlFor="work-date">Выбрать дату</label><input id="work-date" className="text-field" type="date" value={workDate} onChange={(event) => setWorkDate(event.target.value)} /><div className="feature-row"><div className="feature-copy"><strong>{currentShift ? String(currentShift.subj) : "Выходной"}</strong><small>{currentShift ? String(currentShift.s || "") + "–" + String(currentShift.e || "") : "Смена не запланирована"}</small></div><button className="sync-retry" onClick={toggleWorkException}>{currentShift ? "Сделать выходным" : "Добавить смену"}</button></div>{nextDays.map((item) => <div className="feature-row" key={item.key}><span className="feature-date">{item.key.slice(8, 10)} {dayNames[new Date(item.key + "T12:00:00").getDay()]}</span><div className="feature-copy"><strong>{item.shift ? String(item.shift.subj) : "Выходной"}</strong><small>{item.shift ? String(item.shift.s || "") + "–" + String(item.shift.e || "") : "Свободно"}</small></div></div>)}</div>
          </section>}
          {page === "dashboard" && <section className="settings-card">
            <div className="section-heading"><div><h2>Главный экран</h2><p>Настрой дополнительные карточки и их порядок</p></div></div>
            {dashboardOrder.map((key, index) => {
              const label = key === "workShift" ? "Рабочая смена" : key === "habits" ? "Привычки" : "Быстрые заметки";
              return <div className="feature-row" key={key}>
                <label className="feature-copy"><strong>{label}</strong><small>{key === "workShift" ? "Показывать смены в расписании дня" : "Показывать на главном экране"}</small><input type="checkbox" checked={dashboard[key] !== false} onChange={(event) => toggleWidget(key, event.target.checked)} /></label>
                {key !== "workShift" && <div className="feature-order">
                  <button className="quiet-icon" aria-label={`${label} — выше`} disabled={index === 1} onClick={() => moveWidget(key, dashboardOrder[index - 1])}>↑</button>
                  <button className="quiet-icon" aria-label={`${label} — ниже`} disabled={index === dashboardOrder.length - 1} onClick={() => moveWidget(key, dashboardOrder[index + 1])}>↓</button>
                </div>}
              </div>;
            })}
          </section>}
          {page === "week" && <section className="settings-card">
            <div className="section-heading"><div><h2>План недели</h2><p>Пары, работа, задачи и события на семь дней</p></div></div>
            {Array.from({ length: 7 }, (_, index) => {
              const date = new Date(today() + "T12:00:00"); date.setDate(date.getDate() + index);
              const day = date.getDay();
              const key = keyOf(date);
              const taskCount = profile.tasks.filter((task) => task.status !== 2 && task.due === key).length;
              const events = profile.events.filter((event) => event.date === key);
              const shift = workForDate(profile, key)[0];
              const dayLessons = lessonsForDate(profile, key);
              return <div className="feature-week-day" key={key}><div><strong>{dayNames[day]} · {key.slice(8, 10)}.{key.slice(5, 7)}</strong><small>{dayLessons.length} пар · {taskCount} задач · {events.length} событий</small></div><span>{shift ? String(shift.subj) : "Без смены"}</span></div>;
            })}
          </section>}
          {page === "university" && <section className="settings-card">
            <div className="section-heading"><div><h2>Университет</h2><p>Ссылки, преподаватели и учебные заметки</p></div></div>
            {([["name", "Название"], ["url", "Сайт или личный кабинет"], ["login", "Логин"], ["links", "Полезные ссылки"], ["teachers", "Преподаватели"], ["notes", "Заметки"]] as Array<[string, string]>).map(([field, label]) => <label className="feature-field" key={field}><span>{label}</span>{["links", "teachers", "notes"].includes(field) ? <textarea className="text-field feature-textarea" value={String(profile.uni[field] || "")} onChange={(event) => setUni(field, event.target.value)} /> : <input className="text-field" value={String(profile.uni[field] || "")} onChange={(event) => setUni(field, event.target.value)} />}</label>)}
          </section>}
          {page === "schedule" && <section className="settings-card">
            <div className="section-heading"><div><h2>Расписание списком</h2><p>Одна строка: предмет | начало | конец | аудитория | преподаватель</p></div></div>
            <label className="field-label" htmlFor="bulk-date">Дата, для которой добавляем пары</label><input id="bulk-date" className="text-field" type="date" value={bulkDate} onChange={(event) => setBulkDate(event.target.value)} />
            <textarea className="text-field feature-textarea" value={bulkText} onChange={(event) => setBulkText(event.target.value)} placeholder={"Теплотехника | 09:00 | 10:30 | 225\nСельхозмашины | 10:40 | 12:10 | К-2"} />
            <button className="primary-button" onClick={addBulk} disabled={!bulkText.trim()}><Plus size={15} /> Добавить все строки</button>
            <div className="section-heading"><div><h3>Копирование дня</h3><p>Скопировать пары выбранной даты на другую дату</p></div></div>
            <label className="field-label" htmlFor="copy-date">Куда копировать</label><input id="copy-date" className="text-field" type="date" value={copyDate} onChange={(event) => setCopyDate(event.target.value)} />
            <button className="sync-retry" onClick={copyLessons}>Копировать пары с даты выше</button>
            {(profile.scheduleConfig.studyMode === "alternating" || profile.scheduleConfig.studyMode === "hybrid") && <><div className="section-heading"><div><h3>Копирование между неделями</h3><p>Источник определяется по выбранной дате</p></div></div><div className="feature-preset-row"><button className="sync-retry" onClick={() => copyScheduleTemplate(false)}>Этот день → другая неделя</button><button className="sync-retry" onClick={() => copyScheduleTemplate(true)}>Вся неделя → другая неделя</button></div></>}
            <p className="settings-footnote">Копирование по дате добавляет занятия только на выбранный день. Копирование между неделями заменяет выбранный день или всю целевую неделю, не меняя исходную.</p>
          </section>}
          {page === "stats" && <section className="settings-card">
            <div className="section-heading"><div><h2>Статистика</h2><p>Спокойный обзор прогресса без лишней геймификации</p></div></div>
            <div className="task-summary"><div><strong>{profile.tasks.filter((task) => task.status !== 2).length}</strong><span>задач в работе</span></div><div><strong>{profile.tasks.filter((task) => task.status === 2).length}</strong><span>выполнено</span></div><div><strong>{profile.habits.length}</strong><span>привычек</span></div></div>
            <div className="feature-list">{profile.habits.map((habit, index) => { const log = (habit.log && typeof habit.log === "object" ? habit.log : {}) as Record<string, unknown>; const marks = Object.values(log).filter(Boolean).length; return <div className="feature-row" key={String(habit.id || index)}><div className="feature-copy"><strong>{String(habit.name || "Привычка")}</strong><small>{marks} отметок</small></div></div>; })}</div>
            <p className="settings-footnote">Выполненные задачи и отметки привычек сохраняются в общем профиле.</p>
          </section>}
        </>
      )}
    </div>
  );
}
