import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";
const preference = () => typeof window.matchMedia === "function" && window.matchMedia(query).matches;

function subscribe(notify: () => void) {
  if (typeof window.matchMedia !== "function") return () => {};
  const media = window.matchMedia(query);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

// Motion's hook samples at mount in the current dependency; this also follows
// accessibility changes made while the same browser/Telegram view stays open.
export function useSystemReducedMotion() {
  return useSyncExternalStore(subscribe, preference, () => false);
}
