import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  CheckSquare,
  GraduationCap,
  House,
  Layers3,
  Plus,
  Search,
  Settings2,
} from "lucide-react";

type TabId = "today" | "plan" | "tasks" | "study" | "more";

const tabs: Array<{ id: TabId; label: string; Icon: typeof House }> = [
  { id: "today", label: "Сегодня", Icon: House },
  { id: "plan", label: "План", Icon: CalendarDays },
  { id: "tasks", label: "Задачи", Icon: CheckSquare },
  { id: "study", label: "Учёба", Icon: GraduationCap },
  { id: "more", label: "Ещё", Icon: Layers3 },
];

const headings: Record<TabId, { title: string; description: string }> = {
  today: { title: "Твой день", description: "Всё важное на сегодня, без лишнего шума." },
  plan: { title: "План", description: "Расписание и календарь в одном месте." },
  tasks: { title: "Задачи", description: "Дела, которые не должны потеряться." },
  study: { title: "Учёба", description: "Пары, предметы и учебные задания." },
  more: { title: "Ещё", description: "Настройки и дополнительные разделы." },
};

function formatToday(date: Date): string {
  return new Intl.DateTimeFormat("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("today");
  const [showNotice, setShowNotice] = useState(true);
  const today = useMemo(() => formatToday(new Date()), []);
  const heading = headings[activeTab];

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="wordmark" href="#today" aria-label="MYDAY, на главную" onClick={(event) => {
          event.preventDefault();
          setActiveTab("today");
        }}>
          <span className="wordmark-mark">m.</span>
          <span>MYDAY</span>
        </a>
        <div className="topbar-actions">
          <button className="icon-button" type="button" aria-label="Поиск">
            <Search size={19} strokeWidth={1.8} />
          </button>
          <button className="icon-button" type="button" aria-label="Настройки" onClick={() => setActiveTab("more")}>
            <Settings2 size={19} strokeWidth={1.8} />
          </button>
        </div>
      </header>

      <main className="main-content">
        <div className="date-label">{today}</div>
        <div className="page-heading">
          <div>
            <motion.h1 key={activeTab} initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }}>
              {heading.title}
            </motion.h1>
            <p>{heading.description}</p>
          </div>
          <button className="add-button" type="button" aria-label="Добавить">
            <Plus size={21} />
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.section
            key={activeTab}
            className="content-panel"
            initial={{ opacity: 0, y: 9 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.18 }}
            aria-label={heading.title}
          >
            {activeTab === "today" ? (
              <>
                <div className="welcome-card">
                  <div className="welcome-kicker">ПРОСТРАНСТВО ДЛЯ ТВОИХ ПЛАНОВ</div>
                  <h2>Освободи голову.<br />MYDAY помнит детали.</h2>
                  <p>Задачи, расписание и личные дела будут собраны в одном понятном месте.</p>
                  <div className="welcome-decoration" aria-hidden="true">m</div>
                </div>
                <div className="section-title-row">
                  <div>
                    <h2>Твой день</h2>
                    <p>Главное на сегодня</p>
                  </div>
                  <span className="quiet-count">0 записей</span>
                </div>
                <div className="empty-card">
                  <div className="empty-icon"><CalendarDays size={21} /></div>
                  <strong>Пока день свободен</strong>
                  <span>Добавь задачу или занятие, и они появятся здесь.</span>
                </div>
              </>
            ) : activeTab === "plan" ? (
              <div className="feature-card"><CalendarDays /><h2>Твой план</h2><p>Календарь и расписание будут перенесены сюда с сохранением текущих правил недель и дат.</p></div>
            ) : activeTab === "tasks" ? (
              <div className="feature-card"><CheckSquare /><h2>Все задачи под контролем</h2><p>Сохраним категории, сроки, приоритеты, статусы и синхронизацию с Telegram-ботом.</p></div>
            ) : activeTab === "study" ? (
              <div className="feature-card"><GraduationCap /><h2>Учебное пространство</h2><p>Пары, предметы, домашние задания и импорт расписания останутся частью общего профиля.</p></div>
            ) : (
              <div className="feature-card"><Layers3 /><h2>Дополнительные разделы</h2><p>Работа, заметки, привычки, статистика и настройки будут подключены поэтапно.</p></div>
            )}
          </motion.section>
        </AnimatePresence>

        {showNotice && (
          <div className="migration-note" role="status">
            <div><strong>Новая архитектура MYDAY</strong><span>Это отдельная тестовая оболочка. Твои реальные данные и текущая версия пока не затронуты.</span></div>
            <button type="button" aria-label="Скрыть уведомление" onClick={() => setShowNotice(false)}>×</button>
          </div>
        )}
      </main>

      <nav className="bottom-nav" aria-label="Основная навигация">
        {tabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`nav-item ${activeTab === id ? "active" : ""}`}
            type="button"
            aria-current={activeTab === id ? "page" : undefined}
            onClick={() => setActiveTab(id)}
          >
            <Icon size={20} strokeWidth={activeTab === id ? 2.1 : 1.7} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}