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
  HapticFeedback?: { impactOccurred?(style: "light"|"medium"|"heavy"|"rigid"|"soft"): void; selectionChanged?(): void };
  safeAreaInset?: Partial<Record<"top" | "right" | "bottom" | "left", number>>;
  contentSafeAreaInset?: Partial<Record<"top" | "right" | "bottom" | "left", number>>;
  ready(): void;
  openTelegramLink?(url: string): void;
  expand(): void;
  disableVerticalSwipes?(): void;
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
  const applySafeArea = () => {
    for (const edge of ["top","right","bottom","left"] as const) {
      const host = app.contentSafeAreaInset?.[edge] ?? 0;
      const physical = app.safeAreaInset?.[edge] ?? 0;
      // Do not add two independent inset sources: use the space actually required.
      const inset = Math.min(120, Math.max(0,Number.isFinite(host)?host:0,Number.isFinite(physical)?physical:0));
      document.documentElement.style.setProperty("--prism-tg-"+edge,inset+"px");
    }
  };
  applySafeArea();
  app.onEvent?.("safeAreaChanged",applySafeArea);
  app.onEvent?.("contentSafeAreaChanged",applySafeArea);
  app.setHeaderColor?.("#f3f5f9");
  app.setBackgroundColor?.("#f3f5f9");
  app.setBottomBarColor?.("#f3f5f9");
  return app;
}

export function getTelegramInitData(): string {
  return getTelegramWebApp()?.initData ?? "";
}