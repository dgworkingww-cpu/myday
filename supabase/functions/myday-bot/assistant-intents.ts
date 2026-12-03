// Deterministic intent helpers used when the language model is unavailable.
// Keep these pure so voice-transcription edge cases can be regression-tested.
export function normalizeGroupCorrection(input: string): string {
  const command = String(input || "").trim();
  if (!command) return "";

  // Keep the historical YarGAU spelling stable for saved follow-up flows.
  const yarGau = command.match(/(?<!\d)(\d{2})\s*(?:[-–.,]\s*|\s+)?(?:и\s*)?(?:ибо|бот)\s*[-– ]?\s*([1-9])(?!\d)/i)
    || command.match(/(?<!\d)(\d{2})\s*[.,-]\s*([1-9])(?!\d)/);
  if (yarGau) return yarGau[1] + "-ИБО" + yarGau[2];

  // Accept common group formats from other universities and colleges.
  // Prefer a complete program+group code before shorter patterns.
  const patterns = [
    /(?<![\p{L}\d])(\d{2}\.\d{2}\.\d{2}\s*[-–—._/ ]\s*[a-zа-я]{1,10}\s*[-–—._/ ]\s*\d{1,3}[a-zа-я]?)(?![\p{L}\d])/iu,
    /(?<![\p{L}\d])([a-zа-я]{1,10}\s*[-–—._/ ]\s*\d{1,3}[a-zа-я]?)(?![\p{L}\d])/iu,
    /(?<!\d)(\d{1,3}\s*(?:[-–—._/ ]\s*[a-zа-я]{2,10})?\s*[-–—._/ ]\s*\d{1,3})(?!\d)/iu,
  ];
  for (const pattern of patterns) {
    const match = command.match(pattern);
    if (!match) continue;
    const candidate = match[1].trim().replace(/\s+/g, " ");
    // Avoid mistaking ordinary Russian labels ("группа 24", "курс 2")
    // for a complete group identifier.
    if (/^(?:группа|курс|номер|поток|факультет|аудитория|кабинет|пара|семестр)\s+\d+$/i.test(candidate)) continue;
    return candidate;
  }
  return "";
}

export function isWebsiteResearchRequest(input: string): boolean {
  const command = String(input || "").trim();
  if (!command) return false;
  return /(?:зайди|открой|посмотри|найди|проверь|собери|вытащи|изучи).{0,120}(?:сайт|ссылк|страниц|интернет)/i.test(command)
    || /(?:сайт|страниц).{0,120}(?:цены|контакты|данные|информац|характеристик|документ|условия|наличие)/i.test(command)
    || /(?:найди|проверь|собери|вытащи).{0,100}(?:цены|контакты|характеристики|условия|наличие).{0,80}(?:сайт|страниц|компан|магазин|поставщик)/i.test(command);
}

export function isWebsiteContextFollowUp(input: string, hasGroupCorrection = false): boolean {
  const command = String(input || "").trim();
  if (hasGroupCorrection || /https?:\/\//i.test(command)) return true;
  return /(?:открой|открыв|перейди|скачай|разбери|посмотри)?\s*(?:первую|вторую|третью|четвертую|1-ю|2-ю|3-ю|4-ю|первая|вторая|третья|четвертая)\s*(?:ссылк|файл|документ)/i.test(command);
}


export function isWholeAppClearRequest(input: string): boolean {
  const command = String(input || "").trim().toLocaleLowerCase("ru").replace(/ё/g, "е");
  return /^(?:пожалуйста\s+)?(?:удали|очисти|сотри|убери)\s+(?:(?:пока|сейчас|вообще|полностью)\s+)?(?:все(?:\s+(?:данные|записи|приложение|приложения|содержимое))?)(?:\s+(?:из|в)\s+(?:приложения|приложении|myday))?[.! ]*$/i.test(command);
}

export function isAffirmativeReply(input: string): boolean {
  return /^(?:да|давай|подтверждаю|подтвердить|верно|точно|удаляй|согласен|согласна)[.! ]*$/i.test(String(input || "").trim());
}

export function isClearAllConfirmationContext(input: string): boolean {
  const message = String(input || "").toLocaleLowerCase("ru").replace(/ё/g, "е");
  return /удалить\s+все\s+задачи[\s\S]{0,120}события[\s\S]{0,120}домашк/.test(message);
}
