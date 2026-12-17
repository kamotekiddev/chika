import Link from "next/link";
import { IconType } from "react-icons";
import { twMerge } from "tailwind-merge";
import UnreadBadge from "../UnreadBadge";

interface Props {
  href: string;
  icon: IconType;
  label: string;
  isActive?: boolean;
  unread?: number;
  unreadMore?: boolean;
}

const SidebarItem = ({
  href,
  isActive,
  icon: Icon,
  label,
  unread = 0,
  unreadMore = false,
}: Props) => {
  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={twMerge(
        "flex items-center gap-3 rounded-xl px-3 py-2.5 font-medium text-lilac-soft transition-colors hover:bg-white/10 hover:text-white",
        isActive && "bg-ube-light font-semibold text-white hover:bg-ube-light"
      )}
    >
      <Icon aria-hidden="true" className="h-[22px] w-[22px] shrink-0" />
      <span className="flex-1">{label}</span>
      <UnreadBadge count={unread} more={unreadMore} className="text-xs" />
    </Link>
  );
};

export default SidebarItem;
