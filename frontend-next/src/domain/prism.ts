export const PRISM_TABS = ["today", "plan", "tasks", "study", "more"] as const;
export type PrismTab = typeof PRISM_TABS[number];
export const PRISM_NAMES: Record<PrismTab, string> = { today: "Сегодня", plan: "План", tasks: "Задачи", study: "Учёба", more: "Ещё" };
export const PRISM_THEMES = {
  prism: { name: "Призма", accent: "#5556d8", light: "#f2f2f7", dark: "#161a31", sample: "#dfe2ff", wallpaper: "glow" },
  ink: { name: "Чернила", accent: "#9e96f7", light: "#eeeef5", dark: "#121326", sample: "#242343", wallpaper: "grid" },
  peach: { name: "Персик", accent: "#bb522f", light: "#fcf1ec", dark: "#302329", sample: "#f5d6c9", wallpaper: "glow" },
  paper: { name: "Бумага", accent: "#365289", light: "#f5f2e9", dark: "#252532", sample: "#e9e3d2", wallpaper: "plain" },
} as const;
export const PRISM_MODES = {
  base: { name: "Обычный", detail: "День, план, задачи и учёба", tabs: ["today", "plan", "tasks", "study", "more"], start: "today" },
  study: { name: "Учёба", detail: "Пары, предметы, домашние задания", tabs: ["study", "plan", "tasks", "more"], start: "study" },
  work: { name: "Смены", detail: "Рабочее расписание и личный план", tabs: ["study", "today", "plan", "more"], start: "study" },
  focus: { name: "Фокус", detail: "Задачи и ближайшее событие без шума", tabs: ["tasks", "today", "plan", "more"], start: "tasks" },
} as const;
export type PrismPrefs = {
  preset: keyof typeof PRISM_THEMES; accent: string; material: "glass" | "soft" | "matte";
  wallpaper: "plain" | "glow" | "grid"; density: "compact" | "normal" | "roomy";
  text: "normal" | "large"; motion: "auto" | "off"; mode: keyof typeof PRISM_MODES;
  tabs: PrismTab[]; start: PrismTab;
};
export type PrismScheme = "auto" | "light" | "dark";
export const DEFAULT_PRISM: PrismPrefs = { preset: "prism", accent: "", material: "glass", wallpaper: "glow", density: "normal", text: "normal", motion: "auto", mode: "base", tabs: [...PRISM_TABS], start: "today" };
const object = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);
const pick = <T>(value: unknown, choices: readonly T[], fallback: T): T => choices.includes(value as T) ? value as T : fallback;
export function getPrismPrefs(value: unknown): PrismPrefs {
  const v = object(value) ? value : {};
  const raw = Array.isArray(v.tabs) ? v.tabs.filter((t): t is PrismTab => (PRISM_TABS as readonly unknown[]).includes(t)) : DEFAULT_PRISM.tabs;
  const tabs: PrismTab[] = [...new Set(raw.filter(t => t !== "more"))];
  if (!tabs.length) tabs.push("today");
  tabs.push("more"); // The complete toolbox is always one tap away.
  return {
    preset: pick(v.preset, Object.keys(PRISM_THEMES) as PrismPrefs["preset"][], "prism"),
    accent: typeof v.accent === "string" && /^#[0-9a-f]{6}$/i.test(v.accent) ? v.accent : "",
    material: pick(v.material, ["glass", "soft", "matte"] as const, "glass"),
    wallpaper: pick(v.wallpaper, ["plain", "glow", "grid"] as const, "glow"),
    density: pick(v.density, ["compact", "normal", "roomy"] as const, "normal"),
    text: pick(v.text, ["normal", "large"] as const, "normal"),
    motion: pick(v.motion, ["auto", "off"] as const, "auto"),
    mode: pick(v.mode, Object.keys(PRISM_MODES) as PrismPrefs["mode"][], "base"),
    tabs, start: pick(v.start, tabs, tabs[0]),
  };
}
/** A profile refresh must not erase a theme preview the user hasn't applied.
 *  Preserve edits to individual controls and accept remote changes to untouched ones. */
export function rebasePrismPrefs(previous: PrismPrefs, draft: PrismPrefs, next: PrismPrefs): PrismPrefs {
  const values: Record<string,unknown> = {...next};
  for (const key of Object.keys(next) as (keyof PrismPrefs)[]) {
    if (JSON.stringify(draft[key]) !== JSON.stringify(previous[key])) values[key] = draft[key];
  }
  return getPrismPrefs(values);
}

export function prismScheme(value: unknown): PrismScheme {
  return pick(value, ["light", "dark", "auto"] as const, "auto");
}
const rgb = (h: string) => [1,3,5].map(i => parseInt(h.slice(i,i+2),16));
export const prismMix = (from: string, to: string, k: number) => "#" + rgb(from).map((v,i)=>Math.round(v+(rgb(to)[i]-v)*k).toString(16).padStart(2,"0")).join("");
function luminance(hex: string) {
  return rgb(hex).map(v => { const x=v/255; return x<=.04045?x/12.92:((x+.055)/1.055)**2.4; }).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
}
export function prismContrast(a: string, b: string) {
  const x=luminance(a),y=luminance(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}
export function readablePrismColor(a: string, ...backgrounds: string[]) {
  const minimum = (color:string) => Math.min(...backgrounds.map(bg=>prismContrast(color,bg)));
  const toward=minimum("#000000")>minimum("#ffffff")?"#000000":"#ffffff";
  for(let i=0;i<100;i+=2){const c=prismMix(a,toward,i/100); if(minimum(c)>=4.5)return c;}
  return toward;
}
export function prismColors(prefs: PrismPrefs, dark: boolean) {
  const t=PRISM_THEMES[prefs.preset], accent=prefs.accent||t.accent, bg=dark?t.dark:t.light;
  const ink=dark?"#eef0ff":"#191c31", surface=dark?prismMix(bg,"#ffffff",.075):"#ffffff";
  const raised=dark?prismMix(bg,"#ffffff",.115):"#ffffff";
  const soft=prismMix(surface,accent,dark?.21:.12);
  const action=readablePrismColor(accent,surface), color=readablePrismColor(accent,bg,surface,raised,soft);
  return { bg, ink, surface, raised,
    muted:readablePrismColor(dark?"#b9bfdb":"#535c75",bg,surface,raised,soft), accent:color, action,
    onAction:prismContrast(action,"#ffffff")>=4.5?"#ffffff":"#000000",
    soft, raw:accent,
    gridStudy:readablePrismColor(prismMix(surface,color,.28),ink),
    gridEvent:readablePrismColor(prismMix(surface,color,.41),ink),
    gridWork:readablePrismColor(prismMix(surface,"#9a75cb",.36),ink),
  };
}

export function readPrismThemeFile(raw: unknown) {
  if (!object(raw) || raw.format !== "myday-appearance" || raw.version !== 1 || !object(raw.appearance)) throw new Error("Файл не является темой MyDay. Выбери JSON из «Скачать тему».");
  return { prefs:getPrismPrefs(raw.appearance), scheme:prismScheme(raw.scheme) };
}
