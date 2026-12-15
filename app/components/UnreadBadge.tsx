import { twMerge } from "tailwind-merge";

interface Props {
  count: number;
  className?: string;
}

/** Orange count pill. Renders nothing at zero; caps at 99+. */
const UnreadBadge = ({ count, className }: Props) => {
  if (count <= 0) return null;
  return (
    <span
      className={twMerge(
        "inline-grid h-5 min-w-[20px] place-items-center rounded-full bg-kamote-light px-1.5 text-[11px] font-bold text-ink",
        className
      )}
    >
      {count > 99 ? "99+" : count}
      <span className="sr-only"> unread</span>
    </span>
  );
};

export default UnreadBadge;
