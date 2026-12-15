import { differenceInCalendarDays, format } from "date-fns";

/** Time stamp for a row in the chats list: 9:42 AM, Yesterday, Tue, Dec 3. */
export const formatListTime = (value: Date | string, now = new Date()) => {
  const date = new Date(value);
  const days = differenceInCalendarDays(now, date);
  if (days <= 0) return format(date, "p");
  if (days === 1) return "Yesterday";
  if (days < 7) return format(date, "EEE");
  if (date.getFullYear() === now.getFullYear()) return format(date, "MMM d");
  return format(date, "MMM d, yyyy");
};
