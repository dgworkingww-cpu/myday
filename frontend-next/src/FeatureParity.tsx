import { useMemo, useState } from "react";
import { BookOpen, CalendarDays, Check, ChevronRight, ClipboardList, FileText, Plus, Trash2, BriefcaseBusiness, Sparkles, StickyNote, Settings2, GraduationCap } from "lucide-react";
import { workForDate } from "./domain/schedule";
import { normalizeProfile, type MydayProfile, type MydayTask } from "./types/profile";

type Props = {
  profile: MydayProfile;
  updateProfile: (updater: (current: MydayProfile) => MydayProfile) => void;
  onOpenDocument: () => void;
};

const keyOf = (date: Date) => date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
const today = () => keyOf(new Date());
const uid = () => globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2, 11);
const dayNames = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
const patternKinds: Record<string, string> = { "Д": "day", "Н": "night", "О": "recovery", "В": "off", "Р": "work" };
const kindLabels: Record<string, string> = { day: "Дневная смена", night: "Ночная смена", recovery: "Отсыпной", off: "Выходной", work: "Рабочая смена" };

export default function FeatureParity({ profile, updateProfile, onOpenDocument }: Props) {
  const [page, setPage] = useState("home");
  const [habitName, setHabitName] = useState("");
  const [noteText, setNoteText] = useState("");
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

  const setPage = (next: string) => setPageState(next);
  const setPageState = setPage;
  const patch = (fn: (current: MydayProfile) => MydayProfile) => updateProfile((current) => normalizeProfile(fn(current)));
  const currentShift = workForDate(profile, workDate)[0];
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
  const dashboardOrder = Array.isArray(profile.settings.dashboardOrder) ? profile.settings.dashboardOrder.map(String) : ["workShift", "habits", "notes"];
  const toggleWidget = (key: string, enabled: boolean) => patch((current) => ({ ...current, settings: { ...current.settings, dashboard: { ...((current.settings.dashboard || {}) as object), [key]: enabled } } }));
  const moveWidget = (index: number, direction: number) => patch((current) => {
    const order = Array.isArray(current.settings.dashboardOrder) ? current.settings.dashboardOrder.map(String) : ["workShift", "habits", "notes"];
    const target = index + direction;
    if (target < 0 || target >= order.length) return current;
    [order[index], order[target]] = [order[target], order[index]];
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
  const copyLessons = () => patch((current) => {
    const sourceDate = new Date(bulkDate + "T12:00:00");
    const day = sourceDate.getDay();
    const mode = String(current.scheduleConfig.studyMode || "alternating");
    const week = mode === "fixed" ? "fixed" : mode === "alternating" || mode === "hybrid" ? "odd" : "odd";
    const source = mode === "dates" ? ((current.sched.dates[bulkDate] || {})[String(day)] || []) : mode === "cycle" ? ((current.sched.cycle["0"] || {})[String(day)] || []) : mode === "fixed" ? (current.sched.fixed[String(day)] || []) : (current.sched[week] as Record<string, typeof current.sched.odd[string]>)[String(day)] || [];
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

  const pages = [
    ["habits", "Привычки", "Ежедневные отметки", Sparkles],
    ["inbox", "Входящие", "Быстрые заметки и идеи", StickyNote],
    ["work", "Сменный график", "Цикл смен и выходных", BriefcaseBusiness],
    ["dashboard", "Главный экран", "Порядок дополнительных блоков", Settings2],
    ["week", "План недели", "Ближайшие семь дней", CalendarDays],
    ["university", "Университет", "Ссылки, преподаватели и заметки", GraduationCap],
    ["schedule", "Расписание списком", "Массовое добавление и копирование дня", ClipboardList],
    ["documents", "Документы", "Импорт PDF и фотографий", FileText],
  ] as const;
  const goBack = <button className="feature-back" onClick={() => setPage("home")}>‹ Все инструменты</button>;

  return (
    <div className="feature-parity">
      {page === "home" ? (
        <div className="feature-grid">
          {pages.map(([id, title, description, Icon]) => <button className="feature-tile" key={id} onClick={() => setPage(id)}><span className="feature-tile-icon"><Icon size={18} /></span><span><strong>{title}</strong><small>{description}</small></span><ChevronRight size={16} /></button>)}
        </div>
      ) : (
        <>
          {goBack}
          {page === "habits" && <section className="settings-card">
            <div className="section-heading"><div><h2>Привычки</h2><p>Небольшие повторяющиеся действия, без геймификации</p></div></div>
            <form className="feature-inline-form" onSubmit={(event) => { event.preventDefault(); addHabit(); }}><input className="text-field" value={habitName} onChange={(event) => setHabitName(event.target.value)} placeholder="Например, 10 минут чтения" maxLength={100} /><button className="primary-button" disabled={!habitName.trim()}><Plus size={15} /> Добавить</button></form>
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
            <div className="feature-preset-row"><button className="sync-retry" onClick={() => setPatternText("ДНОВ")}>День/ночь/отсыпной/выходной</button><button className="sync-retry" onClick={() => setPatternText("РРВВ")}>2/2</button><button className="sync-retry" onClick={() => setPatternText("РРРРРВВ")}>5/2</button></div>
            <div className="form-grid"><div><label className="field-label" htmlFor="work-anchor">Первый день цикла</label><input id="work-anchor" className="text-field" type="date" value={String(profile.workConfig.anchorDate || today())} onChange={(event) => setWorkField("anchorDate", event.target.value)} /></div><div><label className="field-label" htmlFor="work-until">Повторять до</label><input id="work-until" className="text-field" type="date" value={String(profile.workConfig.endDate || "")} onChange={(event) => setWorkField("endDate", event.target.value)} /></div></div>
            <div className="form-grid"><div><label className="field-label" htmlFor="work-day-start">День · начало</label><input id="work-day-start" className="text-field" type="time" value={String(profile.workConfig.dayStart || "08:00")} onChange={(event) => setWorkField("dayStart", event.target.value)} /></div><div><label className="field-label" htmlFor="work-day-end">День · конец</label><input id="work-day-end" className="text-field" type="time" value={String(profile.workConfig.dayEnd || "20:00")} onChange={(event) => setWorkField("dayEnd", event.target.value)} /></div></div>
            <div className="form-grid"><div><label className="field-label" htmlFor="work-night-start">Ночь · начало</label><input id="work-night-start" className="text-field" type="time" value={String(profile.workConfig.nightStart || "20:00")} onChange={(event) => setWorkField("nightStart", event.target.value)} /></div><div><label className="field-label" htmlFor="work-night-end">Ночь · конец</label><input id="work-night-end" className="text-field" type="time" value={String(profile.workConfig.nightEnd || "08:00")} onChange={(event) => setWorkField("nightEnd", event.target.value)} /></div></div>
            <button className="primary-button" onClick={saveWorkCycle}>Сохранить цикл</button>
            <div className="feature-week-list"><div className="section-heading"><div><h3>Следующие 14 дней</h3><p>Расписание рассчитывается автоматически</p></div></div><label className="field-label" htmlFor="work-date">Выбрать дату</label><input id="work-date" className="text-field" type="date" value={workDate} onChange={(event) => setWorkDate(event.target.value)} /><div className="feature-row"><div className="feature-copy"><strong>{currentShift ? String(currentShift.subj) : "Выходной"}</strong><small>{currentShift ? String(currentShift.s || "") + "–" + String(currentShift.e || "") : "Смена не запланирована"}</small></div><button className="sync-retry" onClick={toggleWorkException}>{currentShift ? "Сделать выходным" : "Добавить смену"}</button></div>{nextDays.map((item) => <div className="feature-row" key={item.key}><span className="feature-date">{item.key.slice(8, 10)} {dayNames[new Date(item.key + "T12:00:00").getDay()]}</span><div className="feature-copy"><strong>{item.shift ? String(item.shift.subj) : "Выходной"}</strong><small>{item.shift ? String(item.shift.s || "") + "–" + String(item.shift.e || "") : "Свободно"}</small></div></div>)}</div>
          </section>}
          {page === "dashboard" && <section className="settings-card">
            <div className="section-heading"><div><h2>Главный экран</h2><p>Настрой дополнительные карточки и их порядок</p></div></div>
            {dashboardOrder.map((key, index) => {
              const label = key === "workShift" ? "Рабочая смена" : key === "habits" ? "Привычки" : "Быстрые заметки";
              return <div className="feature-row" key={key}><label className="feature-copy"><strong>{label}</strong><small>Показывать на главном экране</small><input type="checkbox" checked={dashboard[key] !== false} onChange={(event) => toggleWidget(key, event.target.checked)} /></label><div className="feature-order"><button className="quiet-icon" disabled={index === 0} onClick={() => moveWidget(index, -1)}>↑</button><button className="quiet-icon" disabled={index === dashboardOrder.length - 1} onClick={() => moveWidget(index, 1)}>↓</button></div></div>;
            })}
            <p className="settings-footnote">Основные разделы остаются доступны. Здесь настраиваются только дополнительные карточки.</p>
          </section>}
          {page === "week" && <section className="settings-card">
            <div className="section-heading"><div><h2>План недели</h2><p>Пары, работа, задачи и события на семь дней</p></div></div>
            {Array.from({ length: 7 }, (_, index) => {
              const date = new Date(today() + "T12:00:00"); date.setDate(date.getDate() + index);
              const key = keyOf(date), lessons = profile.sched, day = date.getDay();
              const taskCount = profile.tasks.filter((task) => task.status !== 2 && task.due === key).length;
              const events = profile.events.filter((event) => event.date === key);
              const shift = workForDate(profile, key)[0];
              const dayLessons = (() => {
                const mode = String(profile.scheduleConfig.studyMode || "alternating");
                const bucket = mode === "fixed" ? profile.sched.fixed : mode === "dates" ? (profile.sched.dates[key] || {}) : mode === "cycle" ? (profile.sched.cycle["0"] || {}) : profile.sched.odd;
                return (bucket[String(day)] || []);
              })();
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
            <p className="settings-footnote">Копирование добавляет занятия только на выбранную дату и не меняет исходный недельный шаблон.</p>
          </section>}
          {page === "documents" && <section className="settings-card">
            <div className="section-heading"><div><h2>Документы и импорт</h2><p>Фотографии и PDF с подтверждением перед сохранением</p></div></div>
            <p className="settings-footnote">Разбор документов использует существующий модуль MYDAY. После анализа можно проверить предложения перед записью.</p>
            <button className="sync-retry" onClick={onOpenDocument}><BookOpen size={15} /> Открыть разбор документов</button>
            <button className="sync-retry" onClick={() => { window.location.href = "../index.html"; }}><CalendarDays size={15} /> Открыть импорт расписания из Excel/CSV</button>
          </section>}
        </>
      )}
    </div>
  );
}
