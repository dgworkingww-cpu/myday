export const normalizeSettingsSearch = (text: string) => text.toLocaleLowerCase("ru").replaceAll("ё", "е").trim();

// Keep this vocabulary scoped to visibly available controls, not fuzzy matches
// that suggest the wrong action for a similar-looking Russian word.
const wordGroups = [
  ["анимация","анимации","анимацию","анимаций","движение","движения","переходы"],
  ["выключить","отключить","убрать","без","выключение","отключение"],
  ["вкладка","вкладки","вкладок","вкладку"],
  ["крупнее","крупный","крупные","большой","увеличенный","увеличить"],
  ["уведомление","уведомления","уведомлений","напоминание","напоминания","напоминаний"],
  ["резервная","резервную","резервной","бэкап","бекап"],
  ["темная","темный","темную","ночная","ночной"],
  ["светлая","светлый","светлую"],
];

const alternatives = new Map(wordGroups.flatMap(group => group.map(word => [word,group] as const)));

export function matchesSettingsSearch(query: string, index: string) {
  const searchable = normalizeSettingsSearch(index);
  return normalizeSettingsSearch(query).split(/\s+/).every(word =>
    searchable.includes(word) || (alternatives.get(word)?.some(form => searchable.includes(form)) ?? false));
}
