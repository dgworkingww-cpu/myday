// Deterministic intent helpers used when the language model is unavailable.
// Keep these pure so voice-transcription edge cases can be regression-tested.
export function normalizeGroupCorrection(input: string): string {
  const command = String(input || "").trim();
  const match = command.match(/(?<!\d)(\d{2})\s*(?:[-–.,]\s*|\s+)?(?:и\s*)?(?:ибо|бот)\s*[-– ]?\s*([1-9])(?!\d)/i)
    || command.match(/(?<!\d)(\d{2})\s*[.,-]\s*([1-9])(?!\d)/);
  return match ? match[1] + "-ИБО" + match[2] : "";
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
