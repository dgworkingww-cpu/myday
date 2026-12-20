import { useState, type ReactNode } from "react";
import { Search, House, Bell, Cloud, GraduationCap, ChevronDown, X } from "lucide-react";

const sections = [
  ["home","Главный экран","неделя семь 7 дней понедельник просроченные задачи дальше индикаторы точки занятости рабочие смены привычки заметки сегодня виджеты",House],
  ["study","Учёба","учебное расписание пары опорная неделя четная нечетная верхняя нижняя смена тип цикл режим чередование дата",GraduationCap],
  ["alerts","Напоминания","уведомления разрешить утренний план время домашняя работа дз задание личные задачи обновления учеба",Bell],
  ["data","Данные","синхронизация профиль облако связь обновить повторить бот телеграм telegram резервная копия сохранить экспорт импорт скачать восстановить файл json",Cloud],
] as const;
type Section = typeof sections[number][0];
type Props = { theme:ReactNode; panels:Record<Section,ReactNode>; hints:Record<Section,string> };

export default function SettingsBrowser({theme,panels,hints}:Props) {
  const [query,setQuery]=useState("");
  const q=query.toLowerCase().replaceAll("ё","е").trim();
  const matches=(text:string)=>q.split(/\s+/).every(w=>text.toLowerCase().replaceAll("ё","е").includes(w));
  const showTheme=matches("внешний вид тема приложения светлая темная системная оформление цвет палитра тема стекло матовая анимация движение панель вкладки режим фокус смены импорт");
  const results=sections.filter(([id,title,keywords])=>matches([title,keywords,hints[id]].join(" ")));
  return <div id="more-settings" className="settings-browser">
    <label className="settings-search"><Search size={18} aria-hidden="true"/>
      <input type="search" aria-label="Поиск по настройкам" placeholder="Поиск по настройкам" value={query} onChange={e=>setQuery(e.target.value)}/>
    </label>
    {showTheme && theme}
    <div className="prefs-list">
      {results.map(([id,title,,Icon])=><details key={id+(q?"-result":"")} id={"prefs-"+id} open={q?true:undefined}>
        <summary><span className="prefs-icon"><Icon size={18} aria-hidden="true"/></span>
          <span><strong>{title}</strong><small>{hints[id]}</small></span><ChevronDown size={17} aria-hidden="true"/>
        </summary>
        <div className="prefs-body">{panels[id]}</div>
      </details>)}
    </div>
    {!showTheme && !results.length && <div className="settings-card" role="status">Ничего не найдено<button type="button" className="text-action" onClick={()=>setQuery("")}><X size={15}/>Сбросить поиск</button></div>}
  </div>;
}
