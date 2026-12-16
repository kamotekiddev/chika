import { twMerge } from "tailwind-merge";
import { formatUnread } from "@/libs/unread";

interface Props {
  count: number;
  /** There are more unread than `count`: shows "30+". */
  more?: boolean;
  className?: string;
}

/** Orange count pill. Renders nothing at zero; caps at 99+. */
const UnreadBadge = ({ count, more = false, className }: Props) => {
  if (count <= 0) return null;
  return (
    <span
      className={twMerge(
        "inline-grid h-5 min-w-[20px] place-items-center rounded-full bg-kamote-light px-1.5 text-[11px] font-bold text-ink",
        className
      )}
    >
      {formatUnread(count, more)}
      <span className="sr-only"> unread</span>
    </span>
  );
};

export default UnreadBadge;
