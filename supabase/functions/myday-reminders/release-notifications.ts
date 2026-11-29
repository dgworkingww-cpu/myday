function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[char]!));
}

function splitIntoUsefulPoints(message: string): string[] {
  const normalized = String(message || "")
    .replace(/\r/g, "")
    .replace(/^\s*(?:[-•*]|\d+[.)])\s*/gm, "")
    .trim();
  if (!normalized) return [];

  const lines = normalized.split(/\n+/).map((line) => line.trim()).filter(Boolean);
  const chunks = lines.length > 1
    ? lines
    : (normalized.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [normalized])
        .map((part) => part.trim())
        .filter(Boolean);

  return chunks.slice(0, 6).map((part) => part.replace(/[.!?]+$/, "").trim()).filter(Boolean);
}

export function buildReleaseNotificationMessage(title: string, message: string): string {
  const safeTitle = escapeHtml(String(title || "").trim().slice(0, 140));
  const points = splitIntoUsefulPoints(message);
  const body = points.length
    ? points.map((point, index) => String(index + 1) + ". " + escapeHtml(point.slice(0, 260))).join("\n")
    : "В MYDAY появились полезные улучшения.";
  const result = "✨ <b>Обновление MYDAY</b>\n\n<b>" + safeTitle + "</b>\n\n<b>Что изменилось:</b>\n" + body + "\n\n💡 <i>Изменения уже доступны в боте и приложении.</i>";
  return result.slice(0, 3900);
}
