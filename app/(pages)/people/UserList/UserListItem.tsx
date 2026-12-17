import type { PublicUser } from "@/libs/publicUser";
import { twMerge } from "tailwind-merge";
import Avatar from "@/components/Avatar";

interface Props {
  user: PublicUser;
  isOnline: boolean;
  onSelect: (user: PublicUser) => void;
}

const UserListItem = ({ user, isOnline, onSelect }: Props) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(user)}
      className="group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors hover:bg-white hover:shadow-row focus-visible:bg-white"
    >
      <Avatar
        user={user}
        size="md"
        ringClassName="ring-lilac-50 lg:ring-lilac-100 group-hover:ring-white"
      />
      <span
        className={twMerge(
          "min-w-0 flex-1 truncate text-[15px]",
          isOnline ? "font-semibold" : "font-medium"
        )}
      >
        {user.name}
      </span>
      <span className="text-[13px] font-semibold text-ube opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        Chat
      </span>
    </button>
  );
};

export default UserListItem;
