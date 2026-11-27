import { useSyncExternalStore } from "react";

const compact = window.matchMedia("(max-width: 760px), (pointer: coarse) and (max-width: 1024px)");
const subscribe = (notify: () => void) => {
  compact.addEventListener("change", notify);
  return () => compact.removeEventListener("change", notify);
};

export function useCompactNavigation() {
  return useSyncExternalStore(subscribe, () => compact.matches);
}
