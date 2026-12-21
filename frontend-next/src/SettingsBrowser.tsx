import { createContext, useRef, useState, type ReactNode } from "react";
import { Search, House, Bell, Cloud, GraduationCap, ChevronDown, X } from "lucide-react";
import { matchesSettingsSearch, normalizeSettingsSearch } from "./domain/settingsSearch";
import "./prism-settings-polish.css";

const sections = [
  ["home", "Главный экран", "неделя семь 7 дней понедельник просроченные задачи дальше индикаторы точки занятости рабочие смены привычки быстрые заметки сегодня виджеты стандартный вид", House],
  ["study", "Учёба", "учебное расписание пары опорная неделя четная нечетная верхняя нижняя смена тип цикл режим чередование дата постоянное", GraduationCap],
  ["alerts", "Напоминания", "уведомления разрешить утренний план время домашняя работа дз задание личные задачи обновления учеба включить выключить отключить", Bell],
  ["data", "Данные", "синхронизация профиль облако связь обновить повторить бот телеграм telegram резервная копия копию сохранить экспорт импорт скачать восстановить файл json", Cloud],
] as const;

const appearanceQuick = "оформление внешний вид тема светлая темная системная авто как в системе день ночь";
const appearanceSearch = {
  appearance: "оформление вид темы призма чернила персик бумага цвет акцент палитра фон обои сияние узор материал стекло мягкая матовая импорт скачать экспорт сброс файл json",
  panel: "оформление панель порядок вкладки кнопки начальный экран плотность компактно крупный размер шрифт текст движение анимации выключить отключить закрепить",
  modes: "оформление режимы обычный учеба смены фокус рабочее расписание",
} as const;

export type AppearancePane = keyof typeof appearanceSearch;
export const SettingsSearchContext = createContext<{ query: string; pane: AppearancePane | null }>({ query: "", pane: null });

type Section = typeof sections[number][0];
type Props = { theme: ReactNode; panels: Record<Section, ReactNode>; hints: Record<Section, string> };

export default function SettingsBrowser({ theme, panels, hints }: Props) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Partial<Record<Section, boolean>>>({});
  const [searchOpen, setSearchOpen] = useState<Partial<Record<Section, boolean>>>({});
  const field = useRef<HTMLInputElement>(null);
  const q = normalizeSettingsSearch(query);
  const matches = (text: string) => matchesSettingsSearch(q, text);
  const panelMatch = (Object.keys(appearanceSearch) as AppearancePane[]).find(pane => matches(appearanceSearch[pane])) || null;
  const showTheme = !q || matches(appearanceQuick) || panelMatch !== null;
  const results = sections.filter(([id, title, keywords]) => matches([title, keywords, hints[id]].join(" ")));
  const visible = new Set(results.map(([id]) => id));
  const count = results.length + Number(showTheme);
  const updateQuery = (text: string) => { setQuery(text); setSearchOpen({}); };
  const clear = () => { updateQuery(""); field.current?.focus(); };

  return <div id="more-settings" className="settings-browser">
    <div className="settings-search" role="search" aria-label="Фильтр настроек">
      <Search size={18} aria-hidden="true"/>
      <input ref={field} type="search" aria-label="Поиск по настройкам" placeholder="Поиск по настройкам"
        value={query} onChange={event => updateQuery(event.target.value)} onKeyDown={event => {
          if (event.key === "Escape" && query) {
            event.preventDefault();
            event.stopPropagation();
            clear();
          }
        }}/>
      {query && <button className="prefs-search-clear" type="button" aria-label="Очистить поиск" onClick={clear}><X size={17} aria-hidden="true"/></button>}
    </div>
    <div hidden={!showTheme}>
      <SettingsSearchContext.Provider value={{ query: q, pane: q && !matches(appearanceQuick) ? panelMatch : null }}>
        {theme}
      </SettingsSearchContext.Provider>
    </div>
    <div className="prefs-list" hidden={!results.length}>
      {sections.map(([id,title,,Icon]) => {
        const expanded = q ? searchOpen[id] !== false : open[id] === true;
        return <details key={id} id={"prefs-" + id} hidden={!visible.has(id)} open={visible.has(id) && expanded}>
          <summary onClick={event => {
            event.preventDefault();
            const setter = q ? setSearchOpen : setOpen;
            setter(current => ({ ...current, [id]: !expanded }));
          }}>
            <span className="prefs-icon"><Icon size={18} aria-hidden="true"/></span>
            <strong className="prefs-title">{title}</strong>
            <span className="prefs-value">{hints[id]}</span>
            <ChevronDown className="prefs-chevron" size={16} aria-hidden="true"/>
          </summary>
          <div className="prefs-body">{panels[id]}</div>
        </details>;
      })}
    </div>
    {q && count > 0 && <span className="prefs-visually-hidden" role="status">Найдено разделов: {count}</span>}
    {!count && <div className="prefs-empty">
      <Search size={22} aria-hidden="true"/>
      <div role="status"><strong>Настройки не найдены</strong><p>Попробуй «уведомления», «фон» или «неделя».</p></div>
      <button type="button" className="text-action" onClick={clear}>Сбросить поиск</button>
    </div>}
  </div>;
}
