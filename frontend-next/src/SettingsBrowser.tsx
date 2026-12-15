import { Children, useState, type ReactNode } from "react";
import { Search } from "lucide-react";

const categories = [
  ["Облако", "синхронизация профиль облако связь обновить повторить бот телеграм telegram"],
  ["Вид", "внешний вид тема приложения светлая темная системная оформление цвет экран"],
  ["Главная", "главная главный экран сегодня неделя семь 7 дней понедельник просрочено просроченные задачи дальше индикаторы точки загруженность рабочие смены привычки быстрые заметки"],
  ["Учёба", "учебное расписание учеба пары опорная неделя четная нечетная верхняя нижняя смена тип цикл режим чередование дата"],
  ["Напоминания", "напоминания уведомления разрешить утренний план время домашняя работа дз задание личные задачи обновления учеба"],
  ["Копия", "резервная копия сохранить экспорт импорт данные скачать восстановить файл json"],
];
export default function SettingsBrowser({children}:{children:ReactNode}) {
  const [query,setQuery]=useState("");
  const [category,setCategory]=useState(-1);
  const words=query.toLowerCase().replaceAll("ё","е").trim().split(/\s+/);
  const cards=Children.toArray(children).filter((_,i)=> (category===-1 || category===i) && words.every(w=>categories[i][1].includes(w)));
  return <div className="settings-browser">
    <label className="settings-search"><Search size={18} aria-hidden="true"/>
      <input type="search" aria-label="Поиск по настройкам" placeholder="Поиск по настройкам" value={query} onChange={e=>{setQuery(e.target.value); setCategory(-1);}}/>
    </label>
    {!query && <div className="settings-links" role="group" aria-label="Раздел настроек">
      {["Все",...categories.map(c=>c[0])].map((label,i)=><button type="button" key={label} aria-pressed={category===i-1}
        onClick={()=>setCategory(category===i-1?-1:i-1)}>{label}</button>)}
    </div>}
    {cards.length ? cards : <div className="settings-card" role="status">Ничего не найдено<button type="button" className="text-action" onClick={()=>setQuery("")}>Сбросить поиск</button></div>}
  </div>;
}
