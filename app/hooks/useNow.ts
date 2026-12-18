import { useCallback, useMemo, useSyncExternalStore } from "react";

/**
 * The current time, or null until the page is running in the browser.
 * Times and meal-time dividers depend on the reader's timezone, which the
 * server doesn't know, so they render only on the client.
 *
 * The time is rounded down to `refreshMs` (a minute by default), so the
 * value only changes when the interval ticks over.
 */
const useNow = (refreshMs = 60_000) => {
  const subscribe = useCallback(
    (onTick: () => void) => {
      const timer = setInterval(onTick, refreshMs);
      return () => clearInterval(timer);
    },
    [refreshMs]
  );
  const tick = useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / refreshMs) * refreshMs,
    () => null
  );

  return useMemo(() => (tick === null ? null : new Date(tick)), [tick]);
};

export default useNow;
