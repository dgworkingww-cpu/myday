export interface TelegramUser {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

export interface TelegramWebApp {
  initData: string;
  initDataUnsafe?: { user?: TelegramUser };
  colorScheme?: "light" | "dark";
  viewportHeight?: number;
  viewportStableHeight?: number;
  isExpanded?: boolean;
  ready(): void;
  openTelegramLink?(url: string): void;
  expand(): void;
  setHeaderColor?(color: string): void;
  setBackgroundColor?(color: string): void;
  setBottomBarColor?(color: string): void;
  onEvent?(event: string, callback: () => void): void;
  offEvent?(event: string, callback: () => void): void;
}

declare global {
  interface Window {
    Telegram?: { WebApp?: TelegramWebApp };
  }
}

export function getTelegramWebApp(): TelegramWebApp | null {
  return window.Telegram?.WebApp ?? null;
}

export function initializeTelegramWebApp(): TelegramWebApp | null {
  const app = getTelegramWebApp();
  if (!app) return null;

  app.ready();
  app.expand();
  app.setHeaderColor?.("#f3f5f9");
  app.setBackgroundColor?.("#f3f5f9");
  app.setBottomBarColor?.("#f3f5f9");
  return app;
}

export function getTelegramInitData(): string {
  return getTelegramWebApp()?.initData ?? "";
}