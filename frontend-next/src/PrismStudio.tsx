import { useContext, useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowUp, Check, ChevronDown, ChevronRight, Download, Palette, SlidersHorizontal, Upload } from "lucide-react";
import { SettingsSearchContext, type AppearancePane } from "./SettingsBrowser";
import { DEFAULT_PRISM, PRISM_MODES, PRISM_NAMES, PRISM_TABS, PRISM_THEMES, getPrismPrefs, prismColors, readPrismThemeFile, rebasePrismPrefs, type PrismPrefs, type PrismScheme } from "./domain/prism";
const accents = [["#5556d8","Индиго"], ["#3476b5","Синий"], ["#9d4f8c","Сливовый"], ["#bb522f","Терракота"], ["#2b324d","Графит"]] as const;
const schemes = [["auto","Авто"],["light","Светлая"],["dark","Тёмная"]] as const;
function Choices<T extends string>({ title, value, options, onChange }: {title:string; value:T; options:ReadonlyArray<readonly [T,string]>;onChange:(v:T)=>void}) {
  return <div className="prism-control"><strong>{title}</strong><div className="prism-options" role="group" aria-label={title}>
    {options.map(([k,label])=><button type="button" key={k} aria-pressed={k===value} onClick={()=>onChange(k)}>{label}</button>)}
  </div></div>;
}
export default function PrismStudio({ prefs, scheme, preferredDark, onSave }: {
  prefs:PrismPrefs; scheme:PrismScheme; preferredDark:boolean; onSave:(prefs:PrismPrefs,scheme:PrismScheme)=>void;
}) {
  const [draft,setDraft]=useState(prefs), [appearance,setAppearance]=useState(scheme);
  const [pane,setPane]=useState<AppearancePane>("appearance");
  const [editorOpen,setEditorOpen]=useState(false);
  const search=useContext(SettingsSearchContext);
  useEffect(()=>{
    if (search.pane) { setPane(search.pane); setEditorOpen(true); }
  },[search.pane,search.query]);
  const [feedback,setFeedback]=useState("");
  const saved=useRef({prefs,scheme});
  useEffect(()=>{
    const previous=saved.current;
    saved.current={prefs,scheme};
    if(JSON.stringify(previous.prefs)!==JSON.stringify(prefs))setDraft(current=>rebasePrismPrefs(previous.prefs,current,prefs));
    if(previous.scheme!==scheme)setAppearance(current=>current===previous.scheme?scheme:current);
  },[prefs,scheme]);
  const swatch=PRISM_THEMES[draft.preset];
  const colors=prismColors(draft,appearance==="auto"?preferredDark:appearance==="dark");
  const tabName=(tab:typeof PRISM_TABS[number])=>tab==="study"&&draft.mode==="work"?"Смены":PRISM_NAMES[tab];
  const dirty=JSON.stringify(draft)!==JSON.stringify(prefs)||appearance!==scheme;
  const adjust=<K extends keyof PrismPrefs>(key:K,value:PrismPrefs[K])=>{setDraft(current=>({...current,[key]:value}));setFeedback("");};
  const exportTheme=()=>{
    const blob=new Blob([JSON.stringify({format:"myday-appearance",version:1,scheme:appearance,appearance:draft},null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");a.href=url;a.download="myday-prism-theme.json";document.body.appendChild(a);a.click();a.remove();
    window.setTimeout(()=>URL.revokeObjectURL(url),2000);
    setFeedback("В файле только оформление, без задач и расписания.");
  };
  const importTheme=async(file:File)=>{
    try{
      if(file.size>32768)throw new Error("Файл темы слишком большой.");
      const result=readPrismThemeFile(JSON.parse(await file.text()));
      setDraft(result.prefs);setAppearance(result.scheme);setFeedback("Тема загружена в превью. Нажми «Применить», чтобы сохранить.");
    }catch(error){setFeedback(error instanceof Error&&error.message.startsWith("Файл")?error.message:"Не удалось открыть тему MyDay. Текущий вид не изменился.");}
  };
  const setPinned=(id: typeof PRISM_TABS[number])=>{
    if(id==="more")return;
    if(draft.tabs.includes(id)&&draft.tabs.length<=2){setFeedback("Оставь хотя бы один раздел рядом с «Ещё».");return;}
    const tabs=draft.tabs.includes(id)?draft.tabs.filter(t=>t!==id):[...draft.tabs.filter(t=>t!=="more"),id,"more" as const];
    setDraft(getPrismPrefs({...draft,tabs}));
    setFeedback("");
  };
  return <section className="settings-card prism-studio" aria-labelledby="prism-studio-title">
    <div className="prism-studio-heading">
      <span className="prefs-icon prism-palette-icon"><Palette size={18} aria-hidden="true"/></span>
      <h2 id="prism-studio-title">Оформление</h2>
      <span className="prefs-value">{swatch.name}</span>
    </div>
    <div className="prism-options prism-scheme" role="group" aria-label="Цветовая схема">
      {schemes.map(([id,label])=><button type="button" key={id} title={id==="auto"?"Как в системе":undefined} aria-pressed={appearance===id} onClick={()=>{setAppearance(id);setFeedback("");}}>{label}</button>)}
    </div>
    <button className="prism-editor-toggle" type="button" aria-expanded={editorOpen} aria-controls="prism-appearance-editor"
      onClick={()=>setEditorOpen(v=>!v)}>
      <SlidersHorizontal size={17} aria-hidden="true"/>
      <span><strong>Настроить оформление</strong><small>Темы, акцент, вкладки и режимы</small></span>
      <ChevronDown size={16} aria-hidden="true"/>
    </button>
    <div id="prism-appearance-editor" className="prism-editor-body" hidden={!editorOpen}>
    <div className="prism-sample" data-material={draft.material} data-wallpaper={draft.wallpaper} data-density={draft.density} data-text={draft.text}
      style={{"--sample-bg":colors.bg,"--sample-fg":colors.ink,"--sample-muted":colors.muted,"--sample-accent":colors.accent,"--sample-surface":colors.surface,"--sample-soft":colors.soft} as CSSProperties}>
      <div><small>Предпросмотр · {PRISM_MODES[draft.mode].name}</small><strong>{tabName(draft.start)}</strong><span>14:00 · Теплотехника</span></div>
      <span className="prism-sample-orbit" aria-hidden="true">20 мин</span>
      <div className="prism-sample-dock">{draft.tabs.map(t=><span key={t} data-current={t===draft.start}>{tabName(t)}</span>)}</div>
    </div>
    <div className="prism-options prism-studio-tabs" role="group" aria-label="Раздел мастерской">
      {([["appearance","Вид"],["panel","Панель"],["modes","Режимы"]] as const).map(([id,label])=><button key={id} type="button" aria-pressed={id===pane} onClick={()=>setPane(id)}>{label}</button>)}
    </div>
    {pane==="appearance"&&<>
      <div className="prism-control prism-preset-control"><strong>Темы</strong><div className="prism-presets" role="group" aria-label="Темы">{(Object.entries(PRISM_THEMES) as [PrismPrefs["preset"],typeof swatch][]).map(([id,item])=><button type="button" key={id}
        aria-pressed={id===draft.preset} onClick={()=>{setDraft({...draft,preset:id,accent:"",wallpaper:item.wallpaper});setFeedback("");}}>
        <i style={{"--mini-bg":item.sample,"--mini-accent":item.accent} as CSSProperties} aria-hidden="true"/><span>{item.name}</span></button>)}</div></div>
      <div className="prism-control"><strong>Акцент</strong><div className="prism-swatches" role="group" aria-label="Акцент">
        {accents.map(([c,name])=><button type="button" key={c} title={name} aria-label={"Акцент: "+name} aria-pressed={(draft.accent||swatch.accent).toLowerCase()===c} style={{"--swatch":c} as CSSProperties} onClick={()=>adjust("accent",c)}><i aria-hidden="true"/></button>)}
        <label><span>Свой</span><input type="color" aria-label="Свой акцент" value={draft.accent||swatch.accent} onChange={event=>adjust("accent",event.target.value)}/></label>
      </div></div>
      <Choices title="Материал панели" value={draft.material} onChange={v=>adjust("material",v)} options={[["glass","Стекло"],["soft","Мягкая"],["matte","Матовая"]]}/>
      <Choices title="Фон «Сегодня»" value={draft.wallpaper} onChange={v=>adjust("wallpaper",v)} options={[["plain","Чистый"],["glow","Сияние"],["grid","Узор"]]}/>
    </>}
    {pane==="panel"&&<>
      <Choices title="Плотность" value={draft.density} onChange={v=>adjust("density",v)} options={[["compact","Компактно"],["normal","Обычно"],["roomy","Свободно"]]}/>
      <Choices title="Текст" value={draft.text} onChange={v=>adjust("text",v)} options={[["normal","Обычный"],["large","Крупнее"]]}/>
      <Choices title="Движение" value={draft.motion} onChange={v=>adjust("motion",v)} options={[["auto","Как в системе"],["off","Без анимаций"]]}/>
      <div className="prism-control"><strong>Вкладки на панели</strong>
        <div className="prism-pin-list">{[...draft.tabs,...PRISM_TABS.filter(t=>!draft.tabs.includes(t))].map(id=>{
          const name=tabName(id);const index=draft.tabs.indexOf(id);
          return <div key={id}><label><input type="checkbox" checked={index>=0} disabled={id==="more"} onChange={()=>setPinned(id)}/>{name}</label>
            {index>=0&&id!=="more"&&<span>{([-1,1] as const).map(step=><button type="button" key={step} disabled={index+step<0||index+step>=draft.tabs.length-1}
              aria-label={`Переместить «${name}» ${step<0?"выше":"ниже"}`} onClick={()=>{const tabs=[...draft.tabs];[tabs[index],tabs[index+step]]=[tabs[index+step],tabs[index]];adjust("tabs",tabs);}}>
                {step<0?<ArrowUp size={15}/>:<ArrowDown size={15}/>}</button>)}</span>}
          </div>;})}</div>
      </div>
      <Choices title="Начальный экран" value={draft.start} onChange={v=>adjust("start",v)} options={draft.tabs.map(id=>[id,tabName(id)] as const)}/>
    </>}
    {pane==="modes"&&<div className="prism-mode-list">{(Object.entries(PRISM_MODES) as [PrismPrefs["mode"],(typeof PRISM_MODES)[PrismPrefs["mode"]]][]).map(([id,mode])=><button
      type="button" key={id} aria-pressed={draft.mode===id} onClick={()=>{setDraft({...draft,mode:id,tabs:[...mode.tabs],start:mode.start});setFeedback("");}}>
      <span><strong>{mode.name}</strong><small>{mode.detail}</small></span>{draft.mode===id?<Check size={18}/>:<ChevronRight size={18}/>}</button>)}</div>}
    <div className="prism-studio-actions prism-theme-files">
      <button type="button" className="text-action" onClick={()=>{setDraft(DEFAULT_PRISM);setAppearance("auto");setFeedback("Сброс виден в превью. Нажми «Применить», чтобы сохранить.");}}>Сбросить</button>
      <button type="button" className="text-action" onClick={exportTheme}><Download size={15}/> Скачать тему</button>
      <label className="prism-import"><Upload size={15}/><span>Импорт темы</span><input type="file" accept=".json,application/json" aria-label="Импорт темы" onChange={event=>{const f=event.currentTarget.files?.[0];event.currentTarget.value="";if(f)void importTheme(f);}}/></label>
    </div>
    </div>
    {(dirty || editorOpen || feedback) && <div className="prism-apply-row">
      <div className="prism-apply-status" role="status">{feedback || (dirty ? "Есть несохранённые изменения" : "Изменений нет")}</div>
      {(dirty || editorOpen) && <button type="button" className="primary-button" disabled={!dirty} onClick={()=>{onSave(draft,appearance);setFeedback("Оформление применено.");}}>Применить</button>}
    </div>}
  </section>;
}
