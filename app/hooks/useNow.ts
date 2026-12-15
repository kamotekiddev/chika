import { useEffect, useState } from "react";

/**
 * The current time, or null until the page is running in the browser.
 * Times and meal-time dividers depend on the reader's timezone, which the
 * server doesn't know, so they render only on the client.
 */
const useNow = (refreshMs = 60_000) => {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), refreshMs);
    return () => clearInterval(timer);
  }, [refreshMs]);

  return now;
};

export default useNow;
