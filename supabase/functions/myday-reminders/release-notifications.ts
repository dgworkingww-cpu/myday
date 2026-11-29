function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[char]!));
}

export function buildReleaseNotificationMessage(title: string, message: string): string {
  const safeTitle = escapeHtml(String(title || "").trim().slice(0, 140));
  const safeMessage = escapeHtml(String(message || "").trim().slice(0, 1200));
  return "🚀 <b>MYDAY обновился</b>\n\n<b>" + safeTitle + "</b>\n" + safeMessage;
}
