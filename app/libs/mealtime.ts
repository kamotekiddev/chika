import { differenceInCalendarDays, format, subDays } from "date-fns";

// Chika's day dividers are named after Filipino meal times. See the rule in
// docs/screens.md. Hatinggabi (late night) runs past midnight and belongs to
// the evening it started in, so 1:12 AM reads as "Late last night".

export type MealPeriod =
  | "almusal"
  | "tanghalian"
  | "merienda"
  | "hapunan"
  | "hatinggabi";

const PERIODS: Record<MealPeriod, { name: string; english: string }> = {
  almusal: { name: "Almusal", english: "breakfast" },
  tanghalian: { name: "Tanghalian", english: "lunch" },
  merienda: { name: "Merienda", english: "afternoon" },
  hapunan: { name: "Hapunan", english: "dinner" },
  hatinggabi: { name: "Hatinggabi", english: "late night" },
};

export const getMealPeriod = (date: Date): MealPeriod => {
  const minutes = date.getHours() * 60 + date.getMinutes();
  if (minutes < 5 * 60) return "hatinggabi";
  if (minutes < 10 * 60 + 30) return "almusal";
  if (minutes < 14 * 60) return "tanghalian";
  if (minutes < 17 * 60 + 30) return "merienda";
  if (minutes < 21 * 60 + 30) return "hapunan";
  return "hatinggabi";
};

/** The calendar day a moment belongs to; small hours count as the night before. */
export const getMealDay = (date: Date) =>
  date.getHours() < 5 ? subDays(date, 1) : date;

/** Two messages share a divider when this key matches. */
export const getMealKey = (value: Date | string) => {
  const date = new Date(value);
  return `${format(getMealDay(date), "yyyy-MM-dd")}:${getMealPeriod(date)}`;
};

export interface MealDivider {
  /** The Filipino meal name, e.g. "Almusal". */
  name: string;
  /** Plain English, e.g. "Today, breakfast" or "Late last night". */
  description: string;
}

export const getMealDivider = (
  value: Date | string,
  now: Date = new Date()
): MealDivider => {
  const date = new Date(value);
  const period = getMealPeriod(date);
  const { name, english } = PERIODS[period];
  const day = getMealDay(date);
  const days = differenceInCalendarDays(getMealDay(now), day);

  if (period === "hatinggabi") {
    if (days <= 0) return { name, description: "Late tonight" };
    if (days === 1) return { name, description: "Late last night" };
  }

  let dayLabel: string;
  if (days <= 0) dayLabel = "Today";
  else if (days === 1) dayLabel = "Yesterday";
  else if (days < 7) dayLabel = format(day, "EEE");
  else if (day.getFullYear() === now.getFullYear()) dayLabel = format(day, "MMM d");
  else dayLabel = format(day, "MMM d, yyyy");

  return { name, description: `${dayLabel}, ${english}` };
};
